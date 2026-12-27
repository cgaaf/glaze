import { createApp } from "@reactivescript/runtime";
import "./app.css";
import main from "./app.rx";

performance.mark("start");
const app = createApp({ root: document.getElementById("app") });
app.mount(main(app));
performance.measure("mount", "start");
window.ready = true;
