import { connect } from "@/app/lib/dbConnect";
import { feedback } from "../../route";
import { ObjectId } from "mongodb";
import { revalidatePath } from "next/cache";

 const feedbackCollection=connect("feedbacks")

export async function GET(request,{params}) {
    const {id}= await params;
    if(id.length !=24){
        return Response.json({
            status:400,
            message:"send correct id"
        })
    }
    const query = {_id:new ObjectId(id)}
    const result =await feedbackCollection.findOne(query)
    
    return Response.json(result)
}
export async function DELETE(request,{params}) {
    const {id}= await params;
    if(id.length !=24){
        return Response.json({
            status:400,
            message:"send correct id"
        })
    }
    const query = {_id:new ObjectId(id)}
    const result =await feedbackCollection.deleteOne(query)
    
    return Response.json(result)
}
export async function PATCH(request,{params}) {
    const {id}= await params;
    const {message}= await request.json()

    if(id.length !=24){
        return Response.json({
            status:400,
            message:"send correct id"
        })
    }
        
      if(!message || typeof message !=="string"){
     return Response.json({
        status:400,
        message:"please send a message"
     }) 
    }
    const query = {_id:new ObjectId(id)}
    const newData ={
        $set:{
            message
        }
    }
    const result =await feedbackCollection.updateOne(query,newData)
    revalidatePath('/feedback')
    
    return Response.json(result)
}