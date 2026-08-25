import users from './signup-model';
import workers from '../worker/worker-model';

import jwt from 'jsonwebtoken';
import * as jwtTokenKey from '../../app'
import bcrypt from 'bcryptjs'
const Mongoose = require("mongoose");
const ObjectId = Mongoose.Types.ObjectId;


export const signupNewAccount = function (req, res) {
    try {
      return workers
        .findOne({
          $and: [
            // { password: { $ne: '' } },
            { email: req.body.userEmail },
          ],
        })
        .then(
          async (worker) => {

            if (!worker) { // If no worker found, proceed to set password
              return workers
              .updateOne(
                { email: req.body.userEmail }, 
                { $set: { password: req.body.userPassword } } 
              )
              .then(
                (response) => {
                  const result = {
                    userEmail: req.body.userEmail, 
                    password: req.body.userPassword,
                  };
                  return res.status(200).json(result).end();
                },
                (error) => {
                  return res.status(500).json({ message: "Error updating password" }).end();
                }
              );
            } else if (!worker.password || worker.userRole != 'worker' ) { // Allow signup if password is not set or userRole is not 'worker'
              await workers
              .updateOne(
                { email: req.body.userEmail }, 
                { $set: { password: req.body.userPassword } } 
              )

              return res.status(200).json({ message: "Password set successfully" }).end();



            } else if (worker.userRole == 'worker') { // Prevent signup if userRole is 'worker'
              return res
                .status(400)
                .json({ message: "Not Allowed!" })
                .end();
              
            } else {
              return res
                .status(400)
                .json({ message: "Worker Already Registered" })
                .end();
            }
          },
          (error) => {
            console.log("Error 1", error);
          }
        );
    } catch (err) {
      console.log(err);
    }
  };


  export const loginToAccount = async function (req, res) {
    try {
  
      return await workers
        .findOne({
          $and: [
            { email: req.body.userEmail },
            { password: req.body.userPassword },
            { userRole: { $ne: 'worker' } },

          ],
        })
        .then(
          async (response) => {
            if (!response) {
              if(res.status(400)){
                res.status(400).json({ message: "Invalid Email OR Password OR Have No Permission" }).end();
              } else {
                res.status().json({message: "Error on login"})
              }
            } else {
              let clientAccessId: string = 'all';

              if (response.userRole == 'client_access') {
                clientAccessId = response.selectedClientRoleManager as string;
              }

              const token = jwt.sign(
                { userName: req.body.userEmail, userPassword: req.body.userPassword, workerRole: response.userRole, clientAccessId },
                process.env.TOKEN_KEY || jwtTokenKey.TOKEN_KEY,
                {
                  expiresIn: "7d",
                }
              );


              const reponse = {
                firstName: response.firstName,
                lastName: response.lastName,
                email: response.email,
                workerId: response._id,
                token: token,
                userId: '67055dbd3d89727691ff56e5',
                workerRole: response.userRole,
                clientAccessId
              };

              console.log('Login Response: ', reponse);
              
              res.status(200).json(reponse).end();
            }
          },
          (error) => {
            console.log("Error", error);
          }
        );
    } catch (err) {
      console.log(err);
    }
  };

  /** Mobile app login — allows worker role accounts (admin login still excludes workers). */
  export const mobileLoginToAccount = async function (req, res) {
    try {
      const userEmail = typeof req.body.userEmail === 'string' ? req.body.userEmail.trim() : '';
      const userPassword = typeof req.body.userPassword === 'string' ? req.body.userPassword : '';

      if (!userEmail || !userPassword) {
        return res.status(400).json({ message: 'Email and password are required' }).end();
      }

      const response = await workers.findOne({
        email: userEmail,
        password: userPassword,
      });

      if (!response) {
        return res
          .status(400)
          .json({ message: 'Invalid email or password' })
          .end();
      }

      let clientAccessId: string = 'all';
      if (response.userRole == 'client_access') {
        clientAccessId = response.selectedClientRoleManager as string;
      }

      const token = jwt.sign(
        {
          userName: userEmail,
          userPassword,
          workerRole: response.userRole,
          clientAccessId,
        },
        process.env.TOKEN_KEY || jwtTokenKey.TOKEN_KEY,
        { expiresIn: '7d' },
      );

      return res.status(200).json({
        firstName: response.firstName,
        lastName: response.lastName,
        email: response.email,
        workerId: response._id,
        token,
        userId: response.userId || response._id,
        workerRole: response.userRole,
        clientAccessId,
      }).end();
    } catch (err) {
      console.log(err);
      return res.status(500).json({ message: 'Error on mobile login' }).end();
    }
  };

  export const getUserDetailToSignup = async function (req, res) {
    try {  
      return await workers
        .findOne({
             email: req.query.userEmail ,
        })
        .then(
          async (response) => {
            if (!response) {
                res.status().json({message: "User Not Exist"})
            } else {
              res.status(200).json(response).end();
            }
          },
          (error) => {
            console.log("Error", error);
          }
        );
    } catch (err) {
      console.log(err);
    }
  };


