import { User } from '../model/userModel.js'

 const createUser = async(req, res) => {
    try {
        const {name, contact, email, gender} =  req.body

        await User.create({name,contact,email,gender})
        res.status(200).json({msg:'user save successfully'})

    } catch (error) {
        res.status(500).json({error})
    }
}


    export {createUser}

