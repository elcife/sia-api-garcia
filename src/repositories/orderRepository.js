//GARCIA SEAN JOHN
const supabase = require("../config/supabaseClient"); 
//GetAllOrders from the Supabase
async function getAllOrders() {
    const {data, error} = await supabase
        .from("orders")
        .select("*")
        .order("created_at", {ascending: true});

    
    if (error) {
        throw error;
    }

    return data;
}

module.exports = getAllOrders; 


