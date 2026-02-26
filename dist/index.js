import express from "express";
const app = express();
app.get("/", (req, res) => {
    return res.json({ message: "hello" });
});
app.listen(8080, () => {
    console.log("App Started Listening on PORT : 8080");
});
//# sourceMappingURL=index.js.map