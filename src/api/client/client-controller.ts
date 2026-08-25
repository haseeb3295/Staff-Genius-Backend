import Clients from "./client-model";
const Mongoose = require("mongoose");
const ObjectId = Mongoose.Types.ObjectId;

export const addNewClient = async function (req, res) {
    try {
        const createdClient = await Clients.create(req.body);
        if (createdClient) {
            return res.status(200).json({
                status: 'success',
                message: 'New Client created successfully',
                data: createdClient
            });
        } else {
            res.status().json({
                status: 'Error',
                message: 'Error in creating Client'
            })
        }
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.name,
            });
        }
        throw new Error("Error creating new Client");
    }
};

export const getAllClients = async function (req, res) {
    try {
        const clientAccessId = req.user?.clientAccessId;
        let query: any = {};
        

        // If req.user.clientAccessId is provided and valid, then only fetch events with that client
        if (req.user?.workerRole === 'client_access' && clientAccessId !== 'all') {
            query._id = clientAccessId;
        }
            
        const clients = await Clients.find(query).sort({ clientName: 1 });
        if (clients) {

            return res.status(200).json({
                status: 'success',
                message: 'get client successfully',
                data: clients
            });
        } else {
            return res.status().json({
                status: 'success',
                message: 'getting error to fetch client',
            });
        }
    } catch (err) {
        console.log('err: ', err);
        throw new Error("Error geting client");

    }
}

export const getClientById = async function (req, res) {
    try{
        const client = await Clients.findById({ _id: req.params.id });
        if (client) {

            return res.status(200).json({
                status: 'success',
                message: 'get client by id successfully',
                data: client
            });
        } else {
            return res.status().json({
                status: 'error',
                message: 'getting error to fetch client',
            });
        }
    } catch (err){

    }
}

export const updateClientById = async function (req, res) {
    try{
        const client = await Clients.findByIdAndUpdate(new ObjectId(`${req.params.id}`), req.body);
        if (client) {

            return res.status(200).json({
              status: 'success',
              message: 'client updated successfully',
              data: client
            });
          } else {
            return res.status().json({
              status: 'Error',
              message: 'Failed to update client'
            })
          }
    } catch (err){
        console.log('err: ', err);

    }
}

export const archivedInarchiedClient = async function (req,res) {
    try{
        const client = await Clients.findById(req.params.id);
        if (!client) {
          return res.status(404).json({ message: 'client not found' });
        }
    
        client.archived = !client.archived;
        await client.save();
        if(client){
        return res.status(200).json({
            status: 'success',
            message: 'successfully archive status updated',
        });
    } else {
        return res.status().json({
            status: 'failed',
            message: 'error updating archive',
        });
    }
    } catch {
        throw new Error("Error geting client");

    }

}




