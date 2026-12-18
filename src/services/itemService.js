const  itemRepository = require('../repositories/itemRepository');
//getting all items from the database
async function getAllItems() {
    return await itemRepository.getAllItems();
}

async function getItemById(Itemid) {
    const item = await itemRepository.getItemById(Itemid);
    //error if item is not available
    if (item){
        const error = new Error('item not found')
        error.statusCode = 404;
        throw error;
    }

    return item;
}

module.exports = {
    getAllItems,
    getItemById,
};