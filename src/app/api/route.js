export const feedback =[
    {
        id:1,
        message:"moja joisilo khabar"
    },
    {
        id:2,
        message:"wow ! moja joisilo khabar"
    },
]
export async function GET(request) {
    return Response.json({
        status:200,
        message:"api created"
    })
}