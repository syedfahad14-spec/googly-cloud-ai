const express = require("express");
const path = require("path");
const app = express();
app.use(express.json({limit:"10mb"}));
app.use(express.static(path.join(__dirname,"public")));
app.post("/api/chat", async (req,res)=>{
  try {
    const key=process.env.GEMINI_API_KEY;
    if(!key) return res.status(503).json({error:"Server owner must add GEMINI_API_KEY in hosting environment variables."});
    const model=process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const response=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,{
      method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:[{parts:[{text:String(req.body.message||"")}]}]})
    });
    const data=await response.json();
    if(!response.ok) return res.status(response.status).json({error:data.error?.message||"AI provider request failed"});
    const reply=data.candidates?.[0]?.content?.parts?.map(p=>p.text||"").join("")||"No text response.";
    res.json({reply});
  } catch(e){res.status(500).json({error:"Server error. Please check hosting logs."});}
});
const port=process.env.PORT||3000;
app.listen(port,()=>console.log(`GOOGLY AI running on ${port}`));