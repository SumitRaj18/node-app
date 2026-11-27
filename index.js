import express from 'express'
const app = express()

app.get('/',(req,res)=>{
    res.send('Hello')
})
app.get('/health',(req,res)=>{
    res.send('Health OK')
})
app.listen(4000,()=>{
    console.log('Server is running')
})