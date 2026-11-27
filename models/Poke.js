const mongoose = require('mongoose')

const PokeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    poke: {
        name: String,
        weight: Number,
        image: String,
        types: Array,
        abilities: Array,
        moves: Array
    },
    createdAt : {
        type: Date,
        default: Date.now
    }
})

//mongodb collection named here, lowercase plural of name
module.exports = mongoose.model('Poke', PokeSchema)