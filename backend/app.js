const express=require('express');
const app=express();
const cors=require('cors');
const port=5000;

app.use(cors())
app.use(express())

app.get('/lat/:lat/lon/:lon',async(req, res)=>{
    
    const response=await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${req.params.lat}&lon=${req.params.lon}&format=geojson`,{
        method: "GET",
        headers: {
            "User-Agent":"Chrome/71.0"
        }
    });
    const data=await response.json();
    res.json({name: data.features[0].properties.name});
})
app.listen(port,()=>{

    console.log(`listening on port: ${port}`);

})