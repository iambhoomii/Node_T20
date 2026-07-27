const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /api/data:
 *   get:
 *     summary: Get protected API data
 *     description: Returns secure production API response
 *     responses:
 *       200:
 *         description: API is working successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 success: true
 *                 message: Production API Working
 *                 data:
 *                   app: Task 20
 *                   status: Secure
 *       500:
 *         description: Internal server error
 */
router.get("/data", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Production API Working",
        data: {
            app: "Task 20",
            status: "Secure"
        }
    });
});

module.exports = router;