import {Router} from "express"
import { shortenUrl, redirectToUrl } from "../controllers/urlController"

const router = Router();
router.get("/", (req, res) => {
  res.send("URL Shortener Service is running");
});
router.post("/encurtar", shortenUrl);
router.get("/:shortCode", redirectToUrl);

export default router;