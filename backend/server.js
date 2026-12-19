const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { createClient } = require("@supabase/supabase-js");

const app = express();

// Use Render's injected PORT or fall back to 5000 for local dev
const PORT = process.env.PORT || 5000;

// Validate required environment variables before creating the client
if (!process.env.SUPABASE_URL || !process.env.SUPABASE_SECRET_KEY) {
    console.error("FATAL: SUPABASE_URL and SUPABASE_SECRET_KEY must be set in environment variables.");
    process.exit(1);
}

// Supabase admin client — secret key stays on the backend only
const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

// ---------------------------------------------------------------------------
// CORS
// Allow requests from:
//   • Local dev served via VS Code Live Server or any localhost HTTP server
//   • GitHub Pages (update YOUR_GITHUB_USERNAME to your actual username)
//   • Render's own origin when it health-checks the root route
// ---------------------------------------------------------------------------
const ALLOWED_ORIGINS = [
    "http://localhost:5500",
    "http://127.0.0.1:5500",
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    // GitHub Pages URL — replace YOUR_GITHUB_USERNAME with your real username
    "https://YOUR_GITHUB_USERNAME.github.io"
];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (Render health checks, curl, Postman)
        if (!origin) return callback(null, true);

        if (ALLOWED_ORIGINS.includes(origin)) {
            return callback(null, true);
        }

        callback(new Error("CORS: origin not allowed — " + origin));
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: false
}));

app.use(express.json());

// ---------------------------------------------------------------------------
// Health check / home route
// ---------------------------------------------------------------------------
app.get("/", (req, res) => {
    res.json({ status: "ok", message: "PocketPal API is running!" });
});

// ---------------------------------------------------------------------------
// Authentication middleware
// Verifies the Supabase JWT sent by the frontend as "Bearer <token>"
// ---------------------------------------------------------------------------
async function authenticateUser(req, res, next) {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required. Please log in."
            });
        }

        const token = authHeader.split(" ")[1];

        const { data, error } = await supabase.auth.getUser(token);

        if (error || !data.user) {
            return res.status(401).json({
                message: "Invalid or expired session. Please log in again."
            });
        }

        req.user = data.user;
        next();

    } catch (err) {
        console.error("Authentication error:", err.message);
        return res.status(401).json({ message: "Authentication failed." });
    }
}

// ---------------------------------------------------------------------------
// GET /api/expenses — fetch the logged-in user's expenses
// ---------------------------------------------------------------------------
app.get("/api/expenses", authenticateUser, async (req, res) => {
    const { data, error } = await supabase
        .from("expenses")
        .select("*")
        .eq("user_id", req.user.id)
        .order("created_at", { ascending: false });

    if (error) {
        console.error("GET /api/expenses error:", error.message);
        return res.status(500).json({ message: error.message });
    }

    res.json(data);
});

// ---------------------------------------------------------------------------
// POST /api/expenses — add an expense for the logged-in user
// ---------------------------------------------------------------------------
app.post("/api/expenses", authenticateUser, async (req, res) => {
    const { title, amount, category } = req.body;

    if (
        typeof title !== "string" || !title.trim() ||
        typeof category !== "string" || !category.trim() ||
        amount == null ||
        typeof amount === "boolean" ||
        (typeof amount === "string" && amount.trim() === "") ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
    ) {
        return res.status(400).json({
            message: "Please provide a valid title, amount, and category."
        });
    }

    const { data, error } = await supabase
        .from("expenses")
        .insert([{
            title: title.trim(),
            amount: Number(amount),
            category: category.trim(),
            user_id: req.user.id
        }])
        .select()
        .single();

    if (error) {
        console.error("POST /api/expenses error:", error.message);
        return res.status(500).json({ message: error.message });
    }

    res.status(201).json({
        message: "Expense added successfully!",
        expense: data
    });
});

// ---------------------------------------------------------------------------
// PUT /api/expenses/:id — update one of the logged-in user's expenses
// ---------------------------------------------------------------------------
app.put("/api/expenses/:id", authenticateUser, async (req, res) => {
    const expenseId = Number(req.params.id);
    const { title, amount, category } = req.body;

    if (
        !Number.isInteger(expenseId) || expenseId <= 0 ||
        typeof title !== "string" || !title.trim() ||
        typeof category !== "string" || !category.trim() ||
        amount == null ||
        typeof amount === "boolean" ||
        (typeof amount === "string" && amount.trim() === "") ||
        !Number.isFinite(Number(amount)) ||
        Number(amount) <= 0
    ) {
        return res.status(400).json({
            message: "Please provide valid expense details."
        });
    }

    const { data, error } = await supabase
        .from("expenses")
        .update({
            title: title.trim(),
            amount: Number(amount),
            category: category.trim()
        })
        .eq("id", expenseId)
        .eq("user_id", req.user.id)   // ensures users can only update their own rows
        .select()
        .maybeSingle();

    if (error) {
        console.error("PUT /api/expenses/:id error:", error.message);
        return res.status(500).json({ message: error.message });
    }

    if (!data) {
        return res.status(404).json({ message: "Expense not found." });
    }

    res.json({ message: "Expense updated successfully!", expense: data });
});

// ---------------------------------------------------------------------------
// DELETE /api/expenses/:id — delete one of the logged-in user's expenses
// ---------------------------------------------------------------------------
app.delete("/api/expenses/:id", authenticateUser, async (req, res) => {
    const expenseId = Number(req.params.id);

    if (!Number.isInteger(expenseId) || expenseId <= 0) {
        return res.status(400).json({ message: "Please provide a valid expense ID." });
    }

    const { data, error } = await supabase
        .from("expenses")
        .delete()
        .eq("id", expenseId)
        .eq("user_id", req.user.id)   // ensures users can only delete their own rows
        .select()
        .maybeSingle();

    if (error) {
        console.error("DELETE /api/expenses/:id error:", error.message);
        return res.status(500).json({ message: error.message });
    }

    if (!data) {
        return res.status(404).json({ message: "Expense not found." });
    }

    res.json({ message: "Expense deleted successfully!", expense: data });
});

// ---------------------------------------------------------------------------
// Start server
// ---------------------------------------------------------------------------
app.listen(PORT, () => {
    console.log(`PocketPal API running on port ${PORT}`);
});
