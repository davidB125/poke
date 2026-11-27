const Poke = require('../models/Poke')

module.exports = {
    addPoke : async (req, res) => {
        try{
            const pokeName = req.params.pokeName
            const user = req.user
            const {name, weight, image, types, abilities, moves} = req.body

            const findPoke = await Poke.findOne({name: pokeName}).exec()
            if(findPoke) res.json({msg: 'Already stored poke'})
            else{
                const newPoke = await Poke.create({
                    name: pokeName,
                    user: user.id,
                    poke: {
                        name: name,
                        weight: weight,
                        image: image,
                        types: types,
                        abilities: abilities,
                        moves: moves
                    }
                })
                console.log('Poke added')
                res.json({msg: `poke added`})
            }
        }catch(err){
            console.log('Error adding poke: ' + err)
        }
    },


    getPokes : async (req, res) => {
        try{
            const user = req.user
            //gets array of names and poke objs
            const pokes = await Poke.find({user:user.id})

            if(pokes) res.json(pokes)
            else res.json({msg:'in development: finding poke library'})
        }catch(err){
            console.log('Error getting pokes: ' + err)
        }
    },

    deletePoke : async (req, res) => {
        try{
            const user = req.user
            const name = req.params.pokeName
            console.log(name)
            const poke = await Poke.findOneAndDelete({user: user.id, "poke.name": name}).exec()
            console.log(poke)
            if(poke) res.json({msg: 'Poke deleted'})
            else {res.json({error: 'Poke not deleted'})}
        }catch(err){
            console.log('Error deleting poke: ' + err)
        }
    }
}