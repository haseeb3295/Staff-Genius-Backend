import workers from '../worker/worker-model';
import WorkerTag from '../models/workerTag';
import Positions from '../position/position-model';
import Tags from '../tag/tag-model';
import Workers from './worker-model';
const Mongoose = require("mongoose");
import nodemailer from 'nodemailer';
const ObjectId = Mongoose.Types.ObjectId;


export const createNewWorker = async function (req, res) {
    try {
        const worker = req.body;
        const payload = {...req.body};
        delete payload.workerTags;


      const isWorkerMailUnique = await Workers.findOne({
        email: payload.email,
      });

      if (isWorkerMailUnique) {
        return res.status(409).json({
          status: 'error',
          message: 'The email address is already taken by another worker'
      });      }

        const createdWorker = await Workers.create(payload);
        for (let tag of worker.workerTags) {

            console.log(tag._id,tag.tagName,createdWorker._id);
            const tag_id=tag._id
            const worker_id = createdWorker._id;
            const newWorkerTag = new WorkerTag({ tag_id, worker_id });
            await newWorkerTag.save();

        }

        if (createdWorker) {
            return res.status(200).json({
                status: 'success',
                message: 'New worker created successfully',
                data: createdWorker
            });
        } else {
            res.status().json({
                status: 'Error',
                message: 'Error in creating worker'
            })
        }
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors
            });
        }
        throw new Error("Error creating new worker");
    }
};

export const getAllWorkersById = async function (req, res) {
  try {
    // Destructure query and route params
    const { clientIds, positionIds } = req.query;
    const userId = req.params.id;

    // Helper to make sure we always get arrays, even if single string is passed
    const handleArrayParam = (param) => {
      if (param) {
        if (typeof param === 'string') {
          return [param]; // wrap single string in array
        }
        return param; // already an array
      }
      return []; // return empty array if undefined or null
    };

    // Normalize query parameters into arrays
    const clientIdsArray = handleArrayParam(clientIds);
    const positionIdsArray = handleArrayParam(positionIds);

    // Start building MongoDB query filter
    let filter: any = { userId };
    const clientAccessId = req.user?.clientAccessId;

    // This will work if the user only has CLIENT_ACCESS and in that case he'll only see workers who belong to that client
    if (req.user?.workerRole === 'client_access' && clientAccessId !== 'all') { 
      filter.$or = [
        { selectedClient1Id: clientAccessId },
        { selectedClient2Id: clientAccessId }
      ];
    }

    // If client IDs were provided, filter workers linked to either selectedClient1Id or selectedClient2Id
    if (clientIdsArray.length > 0) {
      filter.$or = [
        { selectedClient1Id: { $in: clientIdsArray } },
        { selectedClient2Id: { $in: clientIdsArray } }
      ];
    }

    // If position IDs were provided, filter by workerPositions._id
    if (positionIdsArray.length > 0) {
      filter['workerPositions._id'] = { $in: positionIdsArray };
    }

    // Execute MongoDB query with sorting by first name
    const workers: any = await Workers.find(filter).sort({ firstName: 1 });

    if (workers) {
      // If results found, return them
      return res.status(200).json({
        status: 'success',
        message: 'get worker successfully',
        data: workers,
      });
    } else {
      // Fallback response if no workers found
      return res.status().json({
        status: 'success',
        message: 'getting error to fetch users',
      });
    }
  } catch (err) {
    console.log('err: ', err);
    throw new Error("Error geting worker");
  }
}


export const getAllWorkers = async function (req, res) {
  try {
      // const workers:any = await Workers.find().sort({ firstName: 1 });

      const workers: any = await Workers.aggregate([
          // { $match: { userId: req.params.id } },
          { $addFields: { lowerFirstName: { $toLower: "$firstName" } } },
          { $sort: { lowerFirstName: 1 } }
        ]);
        
      console.log(req.params.id)
      if (workers) {

          return res.status(200).json({
              status: 'success',
              message: 'get workers successfully',
              data: workers,
          });
      } else {
          return res.status().json({
              status: 'success',
              message: 'getting error to fetch users',
          });
      }
  } catch (err) {
      console.log('err: ', err);
      throw new Error("Error geting worker");

  }
}

export const getAllWorkersRoleManagerList = async function (req, res) {
  try {
      const workers:any = await Workers.find(
        {
          $and: [
            // { userId: req.params.id  },
            { userRole: { $ne: 'Worker (No special permissions)' } },
          ],
        }
      ).sort({ firstName: 1 });

      if (workers) {

          return res.status(200).json({
              status: 'success',
              message: 'get worker successfully',
              data: workers,
          });
      } else {
          return res.status().json({
              status: 'success',
              message: 'getting error to fetch users',
          });
      }
  } catch (err) {
      console.log('err: ', err);
      throw new Error("Error geting worker");

  }
}

export const archivedInarchiedWorker = async function (req,res) {
    try{
        const worker = await Workers.findById(req.params.id);
        if (!worker) {
          return res.status(404).json({ message: 'worker not found' });
        }
    
        worker.archived = !worker.archived;
        await worker.save();
        if(worker){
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
        throw new Error("Error geting worker");

    }

}

export const getWorkerById = async function (req, res) {
    try{
        const worker:any = await Workers.findById({ _id: req.params.id });
        const workerTag = await WorkerTag.find({ worker_id: req.params.id }); 
        const tagList = await Tags.find({});
        let tags:any = [];
        workerTag.forEach(res =>{
           const data= tagList.find(rec => rec._id.toString() === res.tag_id.toString())
           if(data){
            tags.push({
                tagName: data.tagName,
                _id: data._id
            })
           }
        })
        const result = {worker, tags}
        if (worker) {

            return res.status(200).json({
                status: 'success',
                message: 'get worker by id successfully',
                data: result,
            });
        } else {
            return res.status().json({
                status: 'success',
                message: 'getting error to fetch worker',
            });
        }
    } catch (err){

    }
}

export const updateWorkerById = async function (req, res) {
    try {
        const workerId = req.params.id;
        const payload = {...req.body};
        delete payload.workerTags;
        const newQualifiedTags = req?.body?.workerTags;

      const isWorkerMailUnique = await Workers.findOne({
        email: payload.email,
        _id: { $ne: workerId }
      });

      if (isWorkerMailUnique) {
        return res.status(409).json({
          status: 'error',
          message: 'The email address is already taken by another worker'
      });
    
    }

        // Update the worker in the Workers collection
        const worker = await Workers.findByIdAndUpdate(workerId, payload, { new: true });

        if (worker) { 

        await WorkerTag.deleteMany({ worker_id: workerId });

        if(newQualifiedTags?.length){
            for (let tag of newQualifiedTags) {
                const tag_id=tag._id
                const worker_id = workerId;
                const newWorkerTag = new WorkerTag({ tag_id, worker_id });
                await newWorkerTag.save();
            }
        }
       
        
            // Get all tags from the Tags collection
            const allTags:any = await Tags.find({});
            
            // Update the Tags collection
            // if (allTags?.length) {
            //     // Loop through each tag in the Tags collection
            //     for (let tag of allTags) {
            //         // Check if the worker is being added to the tag
            //         const isWorkerInTag = newQualifiedTags.some(tag => tag._id == tag._id);
                    
            //         if (isWorkerInTag) {
            //             // Add worker to the tag's qualified workers if the worker is being added
            //             if (!tag.qualifiedWorkers.some(worker => worker._id.toString() === workerId)) {
            //                 tag.qualifiedWorkers.push({
            //                     _id: workerId,
            //                     firstName: worker.firstName,
            //                     lastName: worker.lastName,
            //                     isActive: true,
            //                 });
            //                 await tag.save();
            //             } 
            //         } else {
            //             // Remove worker from the tag's qualified workers if the worker is being removed
            //             const workerIndex = tag.qualifiedWorkers.findIndex(worker => worker._id.toString() === workerId);
            //             if (workerIndex !== -1) {
            //                 tag.qualifiedWorkers.splice(workerIndex, 1);
            //                 await tag.save();
            //             }
            //         }
            //     }
            // }

            // Respond with a success message
            return res.status(200).json({
                status: 'success',
                message: 'Worker updated successfully',
                data: worker
            });
        } else {
            // Worker not found or could not be updated
            return res.status(404).json({
                status: 'error',
                message: 'Failed to update worker'
            });
        }
    } catch (err) {
        console.error('Error:', err);
        return res.status(500).json({
            status: 'error',
            message: 'An error occurred while updating the worker'
        });
    }
};

// const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 587,
//     secure: false,  // true for port 465, false for other ports
//     auth: {
//       user: "wegather326@gmail.com",
//       pass: "ejhm gcpo wsyj uzoz",
//     },
//   });

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,  // true for port 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // const transporter = nodemailer.createTransport({
  //   host: "smtp.ethereal.email",
  //   port: 587,
  //   secure: false, // true for port 465, false for other ports
  //   auth: {
  //     user: "genevieve.waelchi46@ethereal.email",
  //     pass: "6KqnA2ke1Gb47X11UD",
  //   },
  // });

  
export const sendMail = async function (req, res) {
    try {
      updateWorkerRoles()
        const email = req.body;
        console.log('email: ', email);
        const mail = await transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: `${email.email}`,
            subject: "Invitation to join Staff Genius App.",
            text: "Joining Invitation",
            html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <div style="color:#303030;text-align:center;font-family:&quot;Helvetica&quot;,Arial,sans-serif;margin:0;padding:0" bgcolor="#EAEFF3">
        <table cellspacing="0" cellpadding="0" style="width:100%;color:#303030;text-align:center;font-family:&quot;Helvetica&quot;,Arial,sans-serif">
        <tbody><tr>
          <td style="display:block;font-size:1px;line-height:1px;height:24px">&nbsp;</td>
        </tr>
        <tr>
          <td>
            <table cellspacing="0" cellpadding="0" align="center" width="100%" style="border-left-width:1px;border-left-color:#e6e6e6;border-left-style:solid;border-right-width:1px;border-right-color:#e6e6e6;border-right-style:solid;max-width:512px;width:100%;border-top-width:1px;border-top-color:#e6e6e6;border-top-style:solid;padding:0" bgcolor="white">
              <tbody><tr>
                <td width="56">&nbsp;</td>
                <td style="max-width:398px">
    
                  <table cellspacing="0" cellpadding="0" width="100%">
                    <tbody><tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:40px">&nbsp;</td>
                    </tr>
                    <tr>
                      <td>
                        <a href="https://staffgenius.com" title="www.staffgenius.com" target="_blank">
                          <img src="https://staffgenius.com/wp-content/uploads/2021/12/logo.png" alt="Staff Genius" width="87" height="53" style="display:block;width:87px;height:53px;margin-left:auto;margin-right:auto" class="CToWUd" data-bit="iit">
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:40px">&nbsp;</td>
                    </tr>
                  </tbody></table>
    
                </td>
                <td width="56">&nbsp;</td>
              </tr>
            </tbody></table>
          </td>
        </tr>
    </tbody></table>
    
    
        <table cellspacing="0" cellpadding="0" style="width:100%;color:#303030;text-align:center;font-family:&quot;Helvetica&quot;,Arial,sans-serif">
      <tbody><tr>
        <td>
          <table cellspacing="0" cellpadding="0" align="center" width="100%" style="border-left-width:1px;border-left-color:#e6e6e6;border-left-style:solid;border-right-width:1px;border-right-color:#e6e6e6;border-right-style:solid;max-width:512px;width:100%;padding:0" bgcolor="white">
            <tbody><tr>
              <td width="56">&nbsp;</td>
              <td style="max-width:398px">
    
                <table cellspacing="0" cellpadding="0" width="100%">
                  <tbody><tr>
                    <td>
                      <h1 style="font-size:28px;line-height:34px;margin-top:0;margin-bottom:0;padding:0">
                        <span style="width:24px;height:4px;display:block;font-size:2px;line-height:2px;background-color:#00d4d4;margin-left:auto;margin-right:auto;margin-bottom:8px">&nbsp;</span>
                        Staff Genius LLC
                        <br>
                        has invited you to join our platform.
                      </h1>
                      <span style="display:block;font-size:1px;line-height:1px;height:8px">&nbsp;</span>
                      <h2 style="font-size:16px;line-height:24px;font-weight:normal;margin-top:0;margin-bottom:0">
                         Farhan Ghafoor has created an account for you on the <strong>Staff Genius LLC</strong> team.
                      </h2>
                    </td>
                  </tr>
                  <tr>
                    <td style="display:block;font-size:1px;line-height:1px;height:40px">&nbsp;</td>
                  </tr>
                  <tr>
                    <td>
                      <div style="font-size:14px;line-height:20px" align="left">
                        Hi Farhan,
                        <p>
                          Welcome to Staff Genius Platform! we use platform to send you work offers, manage your availability, and track your time.
                        </p>
                        <p>
                          Accept your invite from Farhan to set up your schedule and always know when you work.
                        </p>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="display:block;font-size:1px;line-height:1px;height:24px">&nbsp;</td>
                  </tr>
                  <tr>
                    <td>
                      <a href="${process.env.FRONTEND_URL}/signup?email=${email.email}" title="Activate Your Account" data-saferedirecturl="${process.env.FRONTEND_URL}/signup?email=${email.email}" style="background-color:#f05050;font-size:16px;line-height:20px;color:white;text-align:center;text-decoration:none;display:inline-block;border-radius:4px;padding:0 32px" target="_blank" >
                        <span style="display:block;font-size:1px;line-height:1px;height:16px">&nbsp;</span>
                        &nbsp;&nbsp; Activate Your Account &nbsp;&nbsp;
                        <span style="display:block;font-size:1px;line-height:1px;height:16px">&nbsp;</span>
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="display:block;font-size:1px;line-height:1px;height:16px">&nbsp;</td>
                  </tr>
                  <tr>
                    <td>
                      <div style="font-size:14px;line-height:20px" align="center">
                        Or paste this link into your web browser:
                        <br>
                        <span style="max-width:398px;word-wrap:break-word;display:block">
                          <a href="${process.env.FRONTEND_URL}/signup?email=${email.email}" target="_blank" data-saferedirecturl="${process.env.FRONTEND_URL}/signup?email=${email.email}">${process.env.FRONTEND_URL}/<wbr>signup</a>
                        </span>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td style="display:block;font-size:1px;line-height:1px;height:32px">&nbsp;</td>
                  </tr>
                </tbody></table>
    
              </td>
              <td width="56">&nbsp;</td>
            </tr>
          </tbody></table>
        </td>
      </tr>
    </tbody></table>
    
    
        <table cellspacing="0" cellpadding="0" style="width:100%;color:#303030;text-align:center;font-family:&quot;Helvetica&quot;,Arial,sans-serif">
      <tbody><tr>
        <td>
            <table cellspacing="0" cellpadding="0" align="center" width="100%" style="border-left-width:1px;border-left-color:#e6e6e6;border-left-style:solid;border-right-width:1px;border-right-color:#e6e6e6;border-right-style:solid;max-width:512px;width:100%;border-bottom-width:1px;border-bottom-color:#e6e6e6;border-bottom-style:solid;padding:0" bgcolor="white">
              <tbody><tr>
                <td width="56">&nbsp;</td>
                <td style="max-width:398px">
                  <table cellspacing="0" cellpadding="0" width="100%">
                    <tbody><tr>
                      <td>
                        <div style="font-size:14px;line-height:20px" align="left">
                          Many thanks,
                          <br>
                          The Staff Genius Team
                            <p>
                            P.S. Check out the <a href="staffgenius.com" title="http://community.staffgenius.com/" style="color:#009ae4" target="_blank" >support page</a> if you need help getting started.
                            </p>
                        </div>
                      </td>
                    </tr>
                    <tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:40px">&nbsp;</td>
                    </tr>
                  </tbody></table>
                </td>
                <td width="56">&nbsp;</td>
              </tr>
            </tbody></table>
            <table cellspacing="0" cellpadding="0" align="center" width="100%" style="border-left-width:1px;border-left-color:#e6e6e6;border-left-style:solid;border-right-width:1px;border-right-color:#e6e6e6;border-right-style:solid;max-width:512px;width:100%;border-bottom-width:1px;border-bottom-color:#e6e6e6;border-bottom-style:solid;padding:0" bgcolor="white">
              <tbody><tr>
                <td width="56">&nbsp;</td>
                <td>
    
                  <table cellspacing="0" cellpadding="0" width="100%">
                    <tbody><tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:16px">&nbsp;</td>
                    </tr>
                    <tr>
                      <td style="font-size:14px;line-height:20px" align="center">
                        <strong>Get Nowsta on your mobile device.</strong>
                      </td>
                    </tr>
                    <tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:16px">&nbsp;</td>
                    </tr>
                    <tr>
                      <td>
                        <a href="https://staffgenius.com" title="Download on the App Store" style="text-decoration:none;display:inline-block" target="_blank" data-saferedirecturl="https://staffgenius.com">
                          <img height="48" src="https://ci3.googleusercontent.com/meips/ADKq_NZ2c45K6k4txGlj2tEY8aJFXfLdbEiQjIL1-jZUHItAepVGrFExbgF_Mq2TjXkSQcbHQpD4-uwyDJCz8aaW6EVagmlZjnyvjF0ORaktfZ6WlryN5BywEV0wi8M36-KhUY5pO-U=s0-d-e1-ft#https://s3.amazonaws.com/nowsta-marketing/email/app-store-badge-black%403x.png" alt="Download on the App Store" style="display:inline-block" class="CToWUd" data-bit="iit">
                        </a>
                        &nbsp;
                        <a href="https://staffgenius.com" title="Get it on Google Play" target="_blank" data-saferedirecturl="https://staffgenius.com">
                          <img height="48" src="https://ci3.googleusercontent.com/meips/ADKq_NZzgC3IRxgUe9lZAFRTLrgOJsEJ4qgkv80v3JBHUyD1FuisigZMaCZaormZLYSrubS1Hf4PBZ6phHTYpelQSWZ7hXfZNDk-5Lz_1uA8vU-lSimppSm3bhAWPWE2_y2LIQ=s0-d-e1-ft#https://s3.amazonaws.com/nowsta-marketing/email/google-play-badge%403x.png" alt="Get it on Google Play" class="CToWUd" data-bit="iit">
                        </a>
                      </td>
                    </tr>
                    <tr>
                      <td style="display:block;font-size:1px;line-height:1px;height:32px">&nbsp;</td>
                    </tr>
                  </tbody></table>
    
                </td>
                <td width="56">&nbsp;</td>
              </tr>
            </tbody></table>
        </td>
      </tr>
        <tr>
          <td style="display:block;font-size:1px;line-height:1px;height:24px">&nbsp;</td>
        </tr>
        <tr>
          <td style="font-size:12px;line-height:20px">
            © Copyright 2025 Staff Genius. All rights reserved.
            <br>
            Staff Genius. New York, NY 10003
            <br>
            <a href="https://staffgenius.com" title="www.staffgenius.com" style="color:#009ae4" target="_blank" data-saferedirecturl="https://staffgenius.com">
              www.staffgenius.com
            </a>
          </td>
        </tr>
        <tr>
          <td style="display:block;font-size:1px;line-height:1px;height:32px">&nbsp;</td>
        </tr>
    </tbody></table>
    
      <img src="https://ci3.googleusercontent.com/meips/ADKq_NYllbaiopYA87spSRvmij6CDQrfzaxWi_FSQf_QzPkKmSlbqKiIm03OHxCwIvXdPTurnIYGiEIEoQ7Un93jRs3MQx7LXgO0MGDI1eKjNoDv79IzAS-CJD70FlGiEucpV_suKuUj6GJ5x7lj=s0-d-e1-ft#https://mandrillapp.com/track/open.php?u=30866311&amp;id=e0fa5e23b7ae4cb395d3c8d182130261" height="1" width="1" alt="" class="CToWUd" data-bit="iit" jslog="138226; u014N:xr6bB; 53:WzAsMl0."></div>
</body>
</html>`,
        });
        if (mail) {

            return res.status(200).json({
                status: 'success',
                message: 'Email send successfully'
            });
        } else {
            return res.status().json({
                status: 'success',
                message: 'faild to send email',
            });
        }
    } catch (err) {
        console.log('err: ', err);
        throw new Error("faild to send email");

    }
}


export const getLoggedInUser = async function (req, res) {
  try {

    // console.log(req.user)
    
    return await workers
      .findOne({
        $and: [
          { email: req?.user?.userName }, // searches for the user email
          // { password: req.body.userPassword },
          { userRole: { $ne: 'worker)' } },

        ],
      })
      .then(
        async (response) => {
          if (!response) {
            if(res.status(400)){
              res.status(400).json({ message: "Invalid Email OR Password OR Have No Permission" }).end();
            } else {
              res.status().json({message: "Error getting user details"})
            }
          } else {


            // const reponse = {
            //   firstName: response.firstName,
            //   lastName: response.lastName,
            //   email: response.email,
            //   workerId: response._id,
            //   workerRole: response.userRole,
            // };
            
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
}



async function updateWorkerRoles() {
  try {
      const workers = await Workers.find(); // Fetch all workers

      for (const worker of workers) {
        const userRole: string = worker.userRole as string; // Explicitly cast as string

        if (userRole in roleMapping) {
            worker.userRole = roleMapping[userRole]; // Update userRole
            await worker.save(); // Save the updated document
        }
      }

      console.log("User roles updated successfully.");
  } catch (error) {
      console.error("Error updating user roles:", error);
  }
}



const roleMapping: Record<string, string> = {
  // "Owner": "owner",
  // "Coordinator": "coordinator",
  // "Coordinator (Hide Rates)": "coordinator_hide_rates",
  // "Read-Only Coordinator": "readonly_coordinator",
  // "Read-Only Coordinator (Hide Rates)": "readonly_coordinator_hide_rates",
  // "Tablet Timeclock Manager": "tablet_timeclock_manager",
  // "Client Access": "client_access",
  "Worker (No special permissions)": "worker"
};

export const getPositionsWithWorkerCount = async function (req, res) {
  try {
    // Get all positions
    const positions = await Positions.find({ archived: { $ne: true } }).select('_id positionName');
    
    // Get all workers with their positions
    const workers = await Workers.find({ archived: { $ne: true } }).select('workerPositions');

    // Create a map to store position counts
    const positionCounts = positions.map(position => {
      // Count workers who have this position
      const workerCount = workers.filter(worker => {
        if (!Array.isArray(worker.workerPositions)) {
          return false;
        }
        return worker.workerPositions.some((wp: any) => 
          wp._id === position._id.toString() && wp.isActive !== false
        );
      }).length;

      return {
        positionId: position._id,
        positionName: position.positionName,
        totalWorkers: workerCount
      };
    });

    return res.status(200).json({
      status: 'success',
      message: 'Position counts retrieved successfully',
      data: positionCounts
    });
  } catch (err) {
    console.error('Error:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Error getting position counts'
    });
  }
};