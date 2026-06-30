import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

export const signup=async(req,res)=>
{
    const hash=await bcrypt.hash(req.body.password,10);
    try
    {
        const user=await User.create
        (
            {
                username:req.body.username,
                password:hash
            }
        );
        res.status(201).json(user);
    }
    catch(error)
    {
        res.status(400).json({message:error.message});
    }
};

export const login=async(req,res)=>
{
    try
    {
        const user=await User.findOne
        (
            {
                username:req.body.username
            }
        );
        if(!user)
        {
            return res.json({message:'user not found'});
        }
        const match=await bcrypt.compare(req.body.password,user.password);
        if(!match)
        {
            return res.json({message:'invalid password'});
        }
        const token=jwt.sign
        (
            {
                id:user._id,
                username:user.username   
            },
            process.env.JWT_SECRET
        );
        res.json({token});
    }
    catch(error)
    {
        res.status(500).json({message:error.message});
    }
};