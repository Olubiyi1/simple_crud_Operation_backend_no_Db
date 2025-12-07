import express from "express"
import router from "./Todo_Data/todo.route.js"

const app = express()
app.use(express.json())


app.use("/v1/todos",router)

export default app