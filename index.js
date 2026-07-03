const express = require("express");
const app = express();

app.use(express.json());

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const port = process.env.PORT || 5000;

app.get('/' ,(req,res) =>{
    res.send("simple crud server running")
} )


const uri = `mongodb+srv://simpleCrudUser:yWZk2JVJJSEzIQCo@cluster0.uye9hjt.mongodb.net/?appName=Cluster0`;
//

//

//mongodb+srv://simpleCrudUser:yWZk2JVJJSEzIQCo@cluster0.uye9hjt.mongodb.net/?appName=Cluster0


const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run = async()=>{
    try{

         const db = client.db("simplecrud");
    const userCollection = db.collection("user");

        await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

    app.get('/users', async(req,res)=>{

        const cursor = userCollection.find();
        const result = await cursor.toArray();
        res.send(result)

    })


 app.get("/users/:id", async (req, res) => {
    const id = req.params.id;

    const query = {
        _id: new ObjectId(id)
    };

    const user = await userCollection.findOne(query);

    console.log("user id:", id);
    res.send(user);
});


   app.patch('/users/:id' , async (req,res) => {
    const id  = req.params.id;
    const filter = {
        _id : new ObjectId(id)
    }

    const modifiedUser = req.body;

    const updatedDocument = {
        $set : {
            name: modifiedUser.name,
            email: modifiedUser.email,
            role: modifiedUser.role
        }
    }

    const result = await userCollection.updateOne(filter, updatedDocument)

    res.send(result)
   })

   app.delete("/users/:id", async (req, res) => {
    const id = req.params.id;

    const query = {
        _id: new ObjectId(id)
    };

    app.post( "/users", async (req,res)=> {

        const newUser = req.body;
        console.log("user to be inserted" , newUser)
        const result = await userCollection.insertOne(newUser);
        res.send(result)

    })

    const result = await userCollection.deleteOne(query);

   

    res.send(result);
});

    }

    finally{

        // await client.close();
   

    }


}

run().catch(console.dir);




app.listen(port , ()=>{

     console.log(`Example app listening on port ${port}`);
})