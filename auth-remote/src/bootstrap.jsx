import {createRoot} from "react-dom/client"
import AuthApp from "./App"


const root = createRoot(
    document.getElementById("root")
)

root.render(
    <AuthApp />
)