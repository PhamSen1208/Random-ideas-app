const express = require('express');
const router = express.Router();
const Idea = require('../models/Idea');

//get all ideas
router.get('/', async (request, response) => {
    try 
    {
        const ideas = await Idea.find();
        response.json({success: true, data: ideas});

        if(!ideas)
        {
            return response.status(404).json({success: false, error: 'Not found!'});
        }
    } 
    catch (error) 
    {
        return response.status(500).json({success: false, error: 'Something went wrong!'});
    }
});

//get single idea
router.get('/:id', async (request, response) => {
    try
    {
        const idea = await Idea.findById(request.params.id);
        response.json({success: true, data: idea});

        if(!idea)
        {
            return response.status(404).json({success: false, erorr: 'Not found !'});
        }
    }
    catch(error)
    {
        return response.status(500).json({success: false, error:'Something went wrong'});
    }
});

//add an idea
router.post('/', async (request, response) => {
    const idea = new Idea ({
        text: request.body.text,
        tag: request.body.tag,
        userName: request.body.userName,
    });
    try 
    {
        const savedIdea = await idea.save();
        response.status(201).json({success: true, data: savedIdea});
    } 
    catch (error) {
        return response.status(500).json({success: false, error: 'Something went wrong!'});
    }
});

//delete an idea
router.delete('/:id', async (request, response) => {
    try 
    {
        const deleteIdea = await Idea.findByIdAndDelete(
            request.params.id
        );

        if(!deleteIdea)
        {
            return response.status(404).json({success: false, error: 'Not found !'});
        }
        return response.status(200).json({success: true, data: deleteIdea});
    } 
    catch (error) 
    {
        return response.status(500).json({success: false, error:'Something went wrong !'});    
    }

});

//update idea
router.put('/:id', async (request, response) => {
    try
    {
        const updateIdea = await Idea.findByIdAndUpdate(
            request.params.id,
            {
                $set:{
                    text: request.body.text,
                    tag: request.body.tag,
                    userName: request.body.userName
                }
            },
            {new: true}
        );
        if(!updateIdea)
        {
            return response.status(400).json({success: false, error: 'Not found !' });
        }
        return response.status(200).json({success: true, data: updateIdea});    
    }
    catch(error)
    {
        return response.status(500).json({success: false, error: 'Something went wrong'});
    }
});

module.exports = router;