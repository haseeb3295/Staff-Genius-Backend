import mongoose from "mongoose";
import Events from "../event/event-model";
import Position from "../position/position-model";
import Clients from "../client/client-model";
import workers from "../worker/worker-model";
const { DateTime } = require("luxon");

// const Mongoose = require("mongoose");
// const ObjectId = Mongoose.Types.ObjectId;


export const createNewEvent = async function (req, res) {
    try {
        const { client, user, startTime, endTime } = req.body;

        // Extract the date portion from the startTime
        const eventDate = new Date(startTime);
        eventDate.setHours(0, 0, 0, 0); // Reset time to midnight to compare only the date part

        // Check for existing events with the same client on the same date
        const existingEvent = await Events.findOne({
            client,
            archived: false,
            startTime: {
                $gte: eventDate,
                $lt: new Date(eventDate.getTime() + 24 * 60 * 60 * 1000), // Next day midnight
            },
        });

        if (existingEvent && existingEvent.archived == false) {
            return res.status(400).json({
                status: 'error',
                message: 'An event with the same client already exists on this date.',
            });
        }

        const activityFeed = [
            {
                date: new Date(),
                user: "676e18bbaf7aeed23c69d403",
                type: "newEventCreated",
                details: {}
            }
        ];


        const createdEvent = await Events.create({
            client,
            user,
            startTime,
            endTime,
            activityFeed: activityFeed
        });

        if (createdEvent) {
            return res.status(200).json({
                status: 'success',
                message: 'New Event created successfully',
                data: createdEvent,
                eventid: createdEvent._id
            });
    } else {
            res.status(500).json({
                status: 'Error',
                message: 'Error in creating Event'
            })
        }
        
        
        
    } catch (err) {
        console.error(err)
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors,
            });
        }
        throw new Error("Error creating new Event");
    }
};

export const createNewEventAvailability = async function (req, res) {
    try {
        const { client, user, startTime, endTime, selectedWorkers } = req.body;

        // Extract the date portion from the startTime
        const eventDate = new Date(startTime);
        eventDate.setHours(0, 0, 0, 0); // Reset time to midnight to compare only the date part

        // Check for existing events with the same client on the same date
        const existingEvent = await Events.findOne({
            client,
            archived: false,
            type: 'availability',
            startTime: {
                $gte: eventDate,
                $lt: new Date(eventDate.getTime() + 24 * 60 * 60 * 1000), // Next day midnight
            },
        });

        if (existingEvent && existingEvent.archived == false) {
            return res.status(400).json({
                status: 'error',
                message: 'An event availability with the same client already exists on this date.',
            });
        }

        const activityFeed = [
            {
                date: new Date(),
                user: "676e18bbaf7aeed23c69d403",
                type: "newEventCreated",
                details: {}
            }
        ];


        const createdEvent = await Events.create({
            client,
            user,
            startTime,
            endTime,
            activityFeed: activityFeed,
            type: 'availability',
            selectedWorkers,
        });

        if (createdEvent) {
            return res.status(200).json({
                status: 'success',
                message: 'New Event Availability created successfully',
                data: createdEvent,
                eventid: createdEvent._id
            });
    } else {
            res.status(500).json({
                status: 'Error',
                message: 'Error in creating Event Availability'
            })
        }
        
        
        
    } catch (err) {
        console.error(err)
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'Validation failed',
                errors: err.errors,
            });
        }
        throw new Error("Error creating new Event Availability");
    }
};

export const updateEventAvailability = async function (req, res) {
    try {
        const { eventId, workersArray } = req.body;

        // Check for existing events with the same client on the same date
        const existingEvent = await Events.findById(eventId);

        if (!existingEvent) {
            return res.status(404).json({
                status: 'error',
                message: 'Event not found',
            });
        }

        if (existingEvent.archived) {
            return res.status(400).json({
                status: 'error',
                message: 'Cannot update an archived event',
            });
        }

        // const activityFeed = [
        //     {
        //         date: new Date(),
        //         user: "676e18bbaf7aeed23c69d403",
        //         type: "newEventCreated",
        //         details: {}
        //     }
        // ];

        // Add new workers to the selectedWorkers array, ensuring no duplicates
        const newWorkers = workersArray.filter(worker => 
            !existingEvent.selectedWorkers.some(existingWorker => existingWorker.worker === worker.worker)
        );

        console.log('workersArray: ', workersArray)
        console.log('newWorkers: ', newWorkers)

        existingEvent.selectedWorkers.push(...newWorkers);
        
        // Update the event
        await existingEvent.save();

        return res.status(200).json({
            status: 'success',
            message: 'Event updated successfully',
            data: existingEvent,
        });

        
        
    } catch (err) {
        console.error(err)
        return res.status(500).json({
            status: 'error',
            message: 'Error updating Event Availability',
            error: err.message,
        });
    
        // throw new Error("Error updating new Event Availability");
    }
};

// export const duplicateEvent = async function (req, res) {
//     try {
//         const { eventId, newDates, duplicateWorkers } = req.body;

//         if (eventId && newDates && duplicateWorkers) {

//             newDates.forEach( async (newDate) => {
                
//                 // Find the original event by its ID
//                 const originalEvent = await Events.findById(eventId);

//                 if (!originalEvent) {
//                     return res.status(404).json({
//                         status: 'error',
//                         message: 'Original event not found.',
//                     });
//                 }

//                 // Extract the date portion from the startTime
//                 const eventDate = new Date(newDate);
//                 eventDate.setHours(0, 0, 0, 0); // Reset time to midnight to compare only the date part

//                 let client = originalEvent.client
//                 // Check for existing events with the same client on the same date
//                 const existingEvent = await Events.findOne({
//                     client,
//                     startTime: {
//                         $gte: eventDate,
//                         $lt: new Date(eventDate.getTime() + 24 * 60 * 60 * 1000), // Next day midnight
//                     },
//                 });

//                 if (existingEvent) {
//                     return res.status(400).json({
//                         status: 'error',
//                         message: 'An event with the same client already exists on this date.',
//                     });
//                 }

//                 // Create a new startTime and endTime based on the new date
//                 const newStartDate = new Date(newDate);
//                 const timeOffset = originalEvent.endTime - originalEvent.startTime; // Calculate duration of the event
//                 const newEndDate = new Date(newStartDate.getTime() + timeOffset);

//                 let duplicatedShifts = [];

//                 if (duplicateWorkers === 'yes') {
//                     // Duplicate the shifts and adjust the assignedWorkerDetails.workerStatus
//                     duplicatedShifts = originalEvent.shifts.map(shift => ({
//                         _id: new mongoose.Types.ObjectId(), // Generate new unique ID for each shift
//                         position: shift.position,
//                         startTime: shift.startTime,
//                         endTime: shift.endTime,
//                         instructions: shift.instructions,
//                         assignedWorkerDetails: shift.assignedWorkerDetails?.map(workerDetail => ({
//                             assignedWorker: workerDetail?.assignedWorker,
//                             workerStatus: workerDetail?.assignedWorker ? 'assigned' : workerDetail.workerStatus,
//                             assignedAt: workerDetail?.assignedWorker ? new Date() : null,
//                             requestedAt: null,
//                             confirmedAt: null,
//                             manuallyConfirmedAt: null,
//                             declinedAt: null,
//                             manuallyDeclinedAt: null,
//                         })),
//                     }));
                    
//                 } else {
//                     duplicatedShifts = originalEvent.shifts.map(shift => ({
//                         _id: new mongoose.Types.ObjectId(), // Generate new unique ID for each shift
//                         position: shift.position,
//                         startTime: shift.startTime,
//                         endTime: shift.endTime,
//                         instructions: shift.instructions,
//                         assignedWorkerDetails: [],
//                     }));

//                 }

//                 // Create the duplicate event
//                 const duplicatedEvent = await Events.create({
//                     client: originalEvent.client,
//                     user: originalEvent.user,
//                     startTime: newStartDate,
//                     endTime: newEndDate,
//                     shifts: duplicatedShifts,
//                     workerInstructions: originalEvent.workerInstructions,
//                     adminNotes: originalEvent.adminNotes,
//                 });

//                 if (duplicatedEvent) {
//                     return res.status(200).json({
//                         status: 'success',
//                         message: 'Event duplicated successfully for date: ' + newDate,
//                         data: duplicatedEvent,
//                     });
//                 } else {
//                     return res.status(400).json({
//                         status: 'error',
//                         message: 'Error duplicating event for: ' + newDate,
//                     });
//                 }
//             });
//         } else {
//             return res.status(400).json({
//                 status: 'error',
//                 message: 'Please provide event id and date.',
//             });

//         }
//     } catch (err) {
//         return res.status(500).json({
//             status: 'error',
//             message: 'Internal server error.',
//             error: err.message,
//         });
//     }
// };


export const duplicateEvent = async function (req, res) {
    try {
        const { eventId, newDates, duplicateWorkers } = req.body;

        if (!eventId || !newDates || !duplicateWorkers) {
            return res.status(400).json({
                status: 'error',
                message: 'Please provide eventId, newDates, and duplicateWorkers.',
            });
        }

        const originalEvent = await Events.findById(eventId).populate("shifts.position");
        let grouped_shifts = groupSimilarShifts(originalEvent);

        if (!originalEvent) {
            return res.status(404).json({
                status: 'error',
                message: 'Original event not found.',
            });
        }

        const results = [];

        
        for (const newDate of newDates) {
            const activityFeed = [
                {
                    date: new Date(),
                    user: "676e18bbaf7aeed23c69d403",
                    type: "newEventCreated",
                    details: {}
                }
            ];

            // Extract the date portion from the newDate
            const eventDate = new Date(newDate);
            eventDate.setHours(0, 0, 0, 0);

            const existingEvent = await Events.findOne({
                client: originalEvent.client,
                archived: false,
                startTime: {
                    $gte: eventDate,
                    $lt: new Date(eventDate.getTime() + 24 * 60 * 60 * 1000),
                },
            });

            console.log('existingEvent.archived: ', existingEvent?.archived);
            
            if ( existingEvent && existingEvent?.archived == false ) {
                results.push({
                    date: newDate,
                    status: 'error',
                    message: 'Event already exists for this date.',
                });
                continue;
            }


            
            // console.log(originalEvent)
            // console.log(grouped_shifts)

            for (const group of grouped_shifts) {
                const activity = {
                    date: new Date(),
                    user: "676e18bbaf7aeed23c69d403",
                    type: "newShiftCreated",
                    position: group.shifts[0].position._id,
                    oldPosition: group.shifts[0].position._id,
                    qty : group.shifts.length,
                    details: {
                        startTime: group.shifts[0].startTime,
                        endTime: group.shifts[0].endTime,
                        instructions: group.shifts[0].instructions
                    }
                }; 

                activityFeed.push(activity);
            }

            const newStartDate = new Date(newDate);
            const timeOffset = originalEvent.endTime - originalEvent.startTime;
            const newEndDate = new Date(newStartDate.getTime() + timeOffset);

            const duplicatedShifts = originalEvent.shifts.map(shift => {
                // Adjust shift.startTime and shift.endTime to the new date
                const shiftStartTime = new Date(newDate);
                shiftStartTime.setHours(
                    new Date(shift.startTime).getHours(),
                    new Date(shift.startTime).getMinutes(),
                    new Date(shift.startTime).getSeconds(),
                    0
                );

                const shiftEndTime = new Date(newDate);
                shiftEndTime.setHours(
                    new Date(shift.endTime).getHours(),
                    new Date(shift.endTime).getMinutes(),
                    new Date(shift.endTime).getSeconds(),
                    0
                );

                return {
                    _id: new mongoose.Types.ObjectId(),
                    position: shift.position,
                    startTime: shiftStartTime,
                    endTime: shiftEndTime,
                    instructions: shift.instructions,
                    assignedWorkerDetails: duplicateWorkers === 'yes'
                        ? shift.assignedWorkerDetails?.map(workerDetail => ({
                            assignedWorker: workerDetail?.assignedWorker,
                            workerStatus: workerDetail?.assignedWorker ? 'assigned' : workerDetail.workerStatus,
                            assignedAt: workerDetail?.assignedWorker ? new Date() : null,
                            requestedAt: null,
                            confirmedAt: null,
                            manuallyConfirmedAt: null,
                            declinedAt: null,
                            manuallyDeclinedAt: null,
                        }))
                        : [],
                };
            });

            const duplicatedEvent = await Events.create({
                client: originalEvent.client,
                user: originalEvent.user,
                startTime: newStartDate,
                endTime: newEndDate,
                shifts: duplicatedShifts,
                workerInstructions: originalEvent.workerInstructions,
                adminNotes: originalEvent.adminNotes,
                activityFeed: activityFeed
            });

            results.push({
                date: newDate,
                status: 'success',
                message: 'Event duplicated successfully.',
                data: duplicatedEvent,
            });
        }

        return res.status(200).json({
            status: 'success',
            message: 'Event duplication process completed.',
            results,
        });
    } catch (err) {
        console.log(err)
        return res.status(500).json({
            status: 'error',
            message: 'Internal server error.',
            error: err.message,
        });
    }
};


export const getEventById = async function(req, res) {
    try {
        const user = req.body;
        const id = req.params.id;
        const event = await Events.findById(id).populate("client").populate("shifts.position").populate("shifts.assignedWorkerDetails.assignedWorker").populate("activityFeed.user").populate("activityFeed.position").populate("activityFeed.oldPosition").populate("activityFeed.worker");

        if (event) {

            // Assume you have the IANA zone in a string
            // const zone = "America/Los_Angeles";
            const zone = event?.client?.timeZone;

            // Get current time in that zone
            const dt = DateTime.now().setZone(zone);

            // Get the abbreviation (e.g., PST or PDT)
            const abbreviationUTCoffset = dt.toFormat("ZZZ");
            const abbreviationShort = dt.toFormat("ZZZZ");
            const abbreviationLong = dt.toFormat("ZZZZZ");

            console.log(`Zone: ${zone}`);
            console.log(`Timezone abbreviation: ${abbreviationUTCoffset}`);
            console.log(`Timezone abbreviationShort: ${abbreviationShort}`);
            console.log(`Timezone abbreviationLong: ${abbreviationLong}`);




            return res.status(200).json({
                status: 'success',
                message: 'get event by id successfull',
                data: event,
                timeZone: {
                    abbreviationUTCoffset,
                    abbreviationShort,
                    abbreviationLong
                }
            });

        } else {
            return res.status(500).json({
                status: 'error',
                message: 'getting error to fetch event',
            });
        }
    } catch (err) {
        res.send(err);
    }
}

// get events who starts in the date whether they end on the same day or other days
export const getEventsByDate = async function (req, res) {
    // console.log('get events by date request received')
    try {
        // const { date } = req.params.date; // Expecting "date" in the format "YYYY-MM-DD"
        const { date } = req.body; // Expecting "date" in the format "YYYY-MM-DD"
        // console.log(date)
        // console.log(req.user)

        // Parse date string as UTC (ignoring local timezone)
        const startOfDay = new Date(Date.UTC(
            Number(date.split('-')[0]),  // Year
            Number(date.split('-')[1]) - 1,  // Month (0-based index)
            Number(date.split('-')[2]),  // Day
            0, 0, 0, 0 // Start of day
        ));

        const endOfDay = new Date(Date.UTC(
            Number(date.split('-')[0]),  // Year
            Number(date.split('-')[1]) - 1,  // Month (0-based index)
            Number(date.split('-')[2]),  // Day
            23, 59, 59, 999 // End of day
        ));

        // console.log(`$gte: ${startOfDay}, $lte: ${endOfDay}`);
        

        let res_events = [];

        // console.log({ $gte: startOfDay, $lte: endOfDay})
        
        // Build the base query
        let query: any = {
            startTime: { $gte: startOfDay, $lte: endOfDay }
        };


        // If req.user.clientAccessId is provided and valid, add it to the query
        if (req.user.workerRole == 'client_access' && req.user.clientAccessId !== 'all') {
            query.client = req.user.clientAccessId;
        }

        const events = await Events.find(query)
            .populate("client")
            .populate("shifts.position")
            .populate("shifts.assignedWorkerDetails");
        
        // console.log({ $gte: startOfDay, $lte: endOfDay})

        // const eventsOnDate = await Events.find(
        //     { startTime: { $gte: startOfDay, $lte: endOfDay } },
        //     { _id: 1 } // Only fetch `_id`
        // );
        // const eventIds = eventsOnDate.map(event => event._id);

        // const events = await Promise.all(
        //     eventIds.map(async (eventId) => {
        //         return await Events.findById(eventId)
        //             .populate("client")
        //             .populate("shifts.position")
        //             .populate("shifts.assignedWorkerDetails.assignedWorker");
        //     })
        // );
        
        
        
        
        if (events.length > 0) {
            // for (let index = 0; index < events.length; index++) {
            //     const eventId = events[index]._id;
            //     const event = await Events.findById(eventId).populate("client").populate("shifts.position").populate("shifts.assignedWorkerDetails.assignedWorker");
                
            //     if (event) {
            //         res_events.push(event);
            //         if (index +1 == events.length) {

            //         }                
            //     }
            // }
            // console.log(events)

            // Log each event in a readable format
            // events.forEach((event, index) => {
                // console.log(`Event ${index + 1}:`, JSON.stringify(event, null, 2)); // Pretty-print the event
            // });
            return res.status(200).send({ message: "Events retrieved successfully", events });
                      
        } else {
            return res.send({ message: "No events found for the given date.", date: date });
            // return res.status(404).send({ message: "No events found for the given date.", date: date });
        }
    } catch (err) {
        return res.send({ message: "An error occurred", error: err.message });
        // return res.status(500).send({ message: "An error occurred", error: err.message });
        
    }
}

// get events who starts in the date and also any events in which any of the shift starts or ends on the day
export const getEventsByDateee = async function (req, res) {
    // console.log('get events by date request received')
    try {
        // const { date } = req.params.date; // Expecting "date" in the format "YYYY-MM-DD"
        const { date } = req.body; // Expecting "date" in the format "YYYY-MM-DD"
        // console.log(date)

        // Parse date string as UTC (ignoring local timezone)
        const startOfDay = new Date(Date.UTC(
            Number(date.split('-')[0]),  // Year
            Number(date.split('-')[1]) - 1,  // Month (0-based index)
            Number(date.split('-')[2]),  // Day
            0, 0, 0, 0 // Start of day
        ));

        const endOfDay = new Date(Date.UTC(
            Number(date.split('-')[0]),  // Year
            Number(date.split('-')[1]) - 1,  // Month (0-based index)
            Number(date.split('-')[2]),  // Day
            23, 59, 59, 999 // End of day
        ));

        // console.log({ $gte: startOfDay, $lte: endOfDay})
        
        // console.log(`$gte: ${startOfDay}, $lte: ${endOfDay}`)
        let res_events = [];

        // fetch all events and availabilityevents
        const events = await Events.find({
            $or: [
              { startTime: { $gte: startOfDay, $lte: endOfDay } },
              { endTime: { $gte: startOfDay, $lte: endOfDay } },
              { shifts: {
                  $elemMatch: {
                    $or: [
                        { startTime: { $gte: startOfDay, $lte: endOfDay } },
                        { endTime: { $gte: startOfDay, $lte: endOfDay } }
                    ]
                  }
              } }
            ]
        })
        .populate("client")
        .populate("shifts.position")
        .populate("shifts.assignedWorkerDetails")
        

        // const eventsOnDate = await Events.find(
        //     { startTime: { $gte: startOfDay, $lte: endOfDay } },
        //     { _id: 1 } // Only fetch `_id`
        // );
        // const eventIds = eventsOnDate.map(event => event._id);

        // const events = await Promise.all(
        //     eventIds.map(async (eventId) => {
        //         return await Events.findById(eventId)
        //             .populate("client")
        //             .populate("shifts.position")
        //             .populate("shifts.assignedWorkerDetails.assignedWorker");
        //     })
        // );
        
        
        
        
        if (events.length > 0) {
            // for (let index = 0; index < events.length; index++) {
            //     const eventId = events[index]._id;
            //     const event = await Events.findById(eventId).populate("client").populate("shifts.position").populate("shifts.assignedWorkerDetails.assignedWorker");
                
            //     if (event) {
            //         res_events.push(event);
            //         if (index +1 == events.length) {

            //         }                
            //     }
            // }
            // console.log(events)

            // Log each event in a readable format
            // events.forEach((event, index) => {
                // console.log(`Event ${index + 1}:`, JSON.stringify(event, null, 2)); // Pretty-print the event
            // });
            return res.status(200).send({ message: "Events retrieved successfully", events });
                      
        } else {
            return res.send({ message: "No events found for the given date.", date: date });
            // return res.status(404).send({ message: "No events found for the given date.", date: date });
        }
    } catch (err) {
        return res.send({ message: "An error occurred", error: err.message });
        // return res.status(500).send({ message: "An error occurred", error: err.message });
        
    }
}

export const getEventById_andUpdateWorkerInstructions = async function(req, res) {
    try {
        const { workerInstructions } = req.body;
        const id = req.params.id;
        // console.log('Worker Instructions received are: ', workerInstructions);
        // console.log('Admin Notes received are: ', adminNotes);
        const event = await Events.findByIdAndUpdate(id, {
            workerInstructions,
        });

        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: 'eventModified_WI',
            details: {
                workerInstructions: workerInstructions,
            }
        };

        event.activityFeed.push(activity);

        await event.save();

        if (event) {

            return res.status(200).json({
                status: 'success',
                message: 'Updating Worker Instructions in event by id successfull',
                // data: event
            });
        } else {
            return res.status().json({
                status: 'error',    
                message: 'getting error to fetch event',
            });
        }
    } catch (err) {
        res.send(err);
    }

}

export const getEventById_andUpdateAdminNotes = async function(req, res) {
    try {
        const { adminNotes } = req.body;
        const id = req.params.id;
        // console.log('Worker Instructions received are: ', workerInstructions);
        // console.log('Admin Notes received are: ', adminNotes);
        const event = await Events.findByIdAndUpdate(id, {
            adminNotes
        });

        
        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: 'eventModified_AN',
            details: {
                adminNotes: adminNotes,
            }
        };

        event.activityFeed.push(activity);

        await event.save();

        if (event) {

            return res.status(200).json({
                status: 'success',
                message: 'Updating Admin Notes in event by id successfull',
                // data: event
            });
        } else {
            return res.status().json({
                status: 'error',    
                message: 'getting error to fetch event',
            });
        }
    } catch (err) {
        res.send(err);
    }
}


export const getTotalEventsInMonth = async function (req, res) {
    try {
        const { year, month } =  req.body;

        if (isNaN(year) || isNaN(month) || month < 1 || month > 12) {
            return res.status(400).json({ error: 'Invalid year or month provided.' });
        }

        // Define the start and end dates of the month in UTC
        const startOfMonth = new Date(Date.UTC(year, month - 1, 1, 0, 0, 0, 0)); // First day of the month
        const endOfMonth = new Date(Date.UTC(year, month, 0, 23, 59, 59, 999)); // Last day of the month

        // console.log('Querying events between:', startOfMonth, 'and', endOfMonth); // Debugging log
        
        // Query the database to find events with startTime within the month
        const totalEvents = await Events.countDocuments({
            startTime: {
                $gte: startOfMonth,
                $lte: endOfMonth
            }
        });

        if (totalEvents) {
            // console.log(`Total Events in month ${month}-${year} are ${totalEvents}`);
    
            return res.status(200).json({
                status: 'success',
                message: 'get all events in month successfull',
                totalEvents: totalEvents
            });

        } else {
            return res.status(200).json({
                status: 'Zero',
                message: 'No events found in a month',
                totalEvents: 0
            });
        }

    } catch (error) {
        console.error('Error retrieving total events in month:', error);
        res.send(error);
    }
}

// Returns an object mapping client id -> number of events for that client
export const getEventCountsPerClient = async function (req, res) {
    try {
        // Aggregate events grouped by `client`. Exclude archived events by default.
        const pipeline = [
            // { $match: { archived: false } },
            { $group: { _id: '$client', count: { $sum: 1 } } }
        ];

        const aggResults = await Events.aggregate(pipeline);

        // console.log('Aggregation results:', aggResults);

        // Convert aggregation results to an object: { clientId: count }
        const counts: any = {};
        aggResults.forEach((r: any) => {
            const key = r._id ? r._id.toString() : 'null';
            counts[key] = r.count;
        });

        // console.log('Event counts per client:', counts);

        return res.status(200).json({
            status: 'success',
            data: counts
        });
    } catch (err) {
        console.error('Error fetching event counts per client:', err);
        return res.status(500).json({
            status: 'error',
            message: 'Error fetching event counts per client',
            error: err.message,
        });
    }
}

export const archiveEventById = async function (req, res) {
    try {
        const id = req.params.id; // Get the event ID from the request parameters

        // Update the event's archived field to true
        const updatedEvent = await Events.findByIdAndUpdate(
            id,
            { archived: true },
            { new: true } // Return the updated document
        );

        
        // Check if the event exists
        if (!updatedEvent) {
            return res.status(404).json({
                status: 'error',
                message: 'Event not found',
            });
        }

        

        for (const shift of updatedEvent.shifts ) {
            shift.assignedWorkerDetails = [];
        }

        await updatedEvent.save();
        
        return res.status(200).json({
            status: 'success',
            message: 'Event archived successfully',
            data: updatedEvent,
        });
    } catch (err) {
        return res.status(500).json({
            status: 'error',
            message: 'An error occurred while archiving the event',
            error: err.message,
        });
    }
};

export const restoreArchivedEventById = async function (req, res) {
    try {
        const id = req.params.id; // Get the event ID from the request parameters

        const event = await Events.findById(id).populate("client")

        const eventDate = new Date(event.startTime);
        eventDate.setHours(0, 0, 0, 0); // Reset time to midnight to compare only the date part

        let cliendId = event.client._id;
        
        // Check for existing events with the same client on the same date
        const existingEvent = await Events.findOne({
            client: cliendId,
            archived: false,
            startTime: {
                $gte: eventDate,
                $lt: new Date(eventDate.getTime() + 24 * 60 * 60 * 1000), // Next day midnight
            },
        });

        if (existingEvent && existingEvent.archived == false) {
            return res.status(400).json({
                status: 'error',
                message: 'ERROR: An event with the same client already exists on this date!',
            });
        }


        // Update the event's archived field to true
        const updatedEvent = await Events.findByIdAndUpdate(
            id,
            { archived: false },
            { new: true } // Return the updated document
        );

        
        // Check if the event exists
        if (!updatedEvent) {
            return res.status(404).json({
                status: 'error',
                message: 'Event not found',
            });
        }

        
        return res.status(200).json({
            status: 'success',
            message: 'Event restored successfully',
            data: updatedEvent,
        });
    } catch (err) {
        return res.status(500).json({
            status: 'error',
            message: 'ERROR: An error occurred while restoring the event',
            error: err.message,
        });
    }
};


export const deleteEventById = async function (req, res) {
    try {
        const user = req.body;
        const id = req.params.id;
        await Events.findByIdAndDelete(id);

        return res.status(200).json({
            status: 'success',
            message: 'Delete event by id successfull',
        });
    } catch (err) {
        return res.send(err);
        return res.status(500).send({ message: "An error occurred", error: err.message });
        
    }
}


export const addShiftsToEvent = async function (req, res) {
    console.log('received request')
    try {
        if(req.body.shifts) {
            const user = req.body.user;
            const eventId = req.params.id;
            let activityDataSavedAlready = false;

            const { sameShifts, qty, activityData } = req.body;

            

            req.body.shifts.forEach( async (shift, index) => {              
                const { startTime, endTime, assignedWorkerDetails, instructions } = shift;
                
                const position = await Position.findOne( { _id: shift.position._id} );

                // console.log("Position is ", position)
                
                
                if (!position) {
                    return res.status(404).send({ message: "Position not found" });
                }

                    // Validate that the event ID is a valid ObjectId
                if (!mongoose.Types.ObjectId.isValid(eventId)) {
                    return res.status(400).send({ message: "Invalid event ID" });
                }
                
                const event = await Events.findById(eventId);
                
                if (!event) {
                    return res.status(404).send({ message: "Event not found" });
                }

                if (sameShifts && index == 0) {
                    const activity = {
                        date: new Date(),
                        user: "676e18bbaf7aeed23c69d403",
                        type: "newShiftCreated",
                        position: req.body.shifts[0].position._id,
                        oldPosition: req.body.shifts[0].position._id,
                        qty : qty,
                        details: {
                            startTime,
                            endTime,
                            instructions
                        }
                    };
        
                    event.activityFeed.push(activity);
                } else {
                    if (activityData && activityDataSavedAlready == false) {
                        console.log(activityData);
                        activityData?.forEach(diff_shift => {
                            const activity = {
                                date: new Date(),
                                user: "676e18bbaf7aeed23c69d403",
                                type: "newShiftCreated",
                                position: diff_shift.position._id,
                                oldPosition: diff_shift.position._id,
                                qty : diff_shift.qty,
                                details: {
                                    startTime : diff_shift.startTime,
                                    endTime: diff_shift.endTime,
                                    instructions: ''
                                }
                            };
                            
                            event.activityFeed.push(activity);
                        });
                        activityDataSavedAlready = true;
                        
                    }
                }


                // console.log('adding shift', shift.position._id)
                
                // Create the new shift object
                const newShift = {
                    _id: new mongoose.Types.ObjectId(), // Unique ID for the shift
                    position: shift.position._id,
                    startTime,
                    endTime,
                    assignedWorkerDetails,
                    instructions,
                };
                
                // Add the new shift to the event's shifts array
                event.shifts.push(newShift);
                
                // Save the updated event back to the database
                await event.save();
                // console.log('saved shift')
            });

            return res.status(201).send({ message: "Shift added successfully"});
        }
        
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'An error occured',
                errors: err.errors,
            });
        }
        throw new Error("Error creating new Shift");
    }
};

// this adds one empty shift in the event.shifts array
export const addOneEmptyShiftToEventShifts = async function (req, res) {
    try {
                
        const user = req.body.user;
        const eventId = req.params.id
        const { startTime, endTime, assignedWorkerDetails, instructions, position, qty } = req.body;
        
        
        // Validate that the event ID is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).send({ message: "Invalid event ID" });
        }
        
        const event = await Events.findById(eventId);
        
        if (!event) {
            return res.status(404).send({ message: "Event not found" });
        }

        // creating activity for frontend
        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: "shiftModified",
            position: position._id,
            oldPosition: null,
            qty : qty + 1, // qty received from frontend
            details: {
                positionChanged: false,
                qtyChanged: true,
                startTimeChanged: false,
                endTimeChanged: false,
                instructionsChanged: false,
            }
        };

        event.activityFeed.push(activity);

        // Create the new shift object
        const newShift = {
            _id: new mongoose.Types.ObjectId(), // Unique ID for the shift
            startTime,
            endTime,
            assignedWorkerDetails,
            position: position._id,
            instructions,
        };

        // Add the new shift to the event's shifts array
        event.shifts.push(newShift);

        // Save the updated event back to the database
        await event.save();

        return res.status(201).send({ message: "Shift added successfully", event });
                
    } catch (err) {
        if (err.name) {
            return res.status(400).json({
                status: 'error',
                message: 'An error occured',
                errors: err.errors,
            });
        }
        throw new Error("Error creating new Shift");
    }
};

export const updateShiftsInEvent = async function (req, res) {
    try {
        const user = req.body.user;
        const eventId = req.params.id;
        const shift_to_remove_Ids = req.body.shift_to_remove_Ids;
        const newShiftsArray = req.body.newShiftsArray;
        
        // Validate that the event ID is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).send({ message: "Invalid event ID" });
        }

        const event = await Events.findById(eventId);

        if (!event) {
            return res.status(404).send({ message: "Event not found" });
        }
        
        let shifts_res = [];

        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: "shiftModified",
            position: null,
            oldPosition: null,
            qty : null,
            details: {
                startTime: null,
                endTime: null,
                instructions: null,
                positionChanged: false,
                qtyChanged: false,
                startTimeChanged: false,
                endTimeChanged: false,
                instructionsChanged: false,
            }
        };

        

        for (const elem of req.body.shifts) {
            const { shiftId, startTime, endTime, assignedWorker, workerStatus, requestedAt, confirmedAt, declinedAt , instructions } = elem;
            

            // Find the shift inside the event's shifts array
            let shift = event.shifts.find(s => s._id.toString() === shiftId);

            if (!shift) {
                return res.status(404).send({ message: "Shift not found" });
            };

            
            if (assignedWorker) {
                let assignedWorkerObj = shift.assignedWorkerDetails.find(s => s.assignedWorker.toString() === assignedWorker);
                
    
                if (!assignedWorkerObj) {
                    return res.status(404).send({ message: "Worker in Shift not found" });
                };
    
    
                // Update the shift with new values
                if (workerStatus) assignedWorkerObj.workerStatus = workerStatus;
                if (requestedAt) assignedWorkerObj.requestedAt = requestedAt;
                if (confirmedAt) assignedWorkerObj.confirmedAt = confirmedAt;
                if (declinedAt) assignedWorkerObj.declinedAt = declinedAt;
                if (instructions) assignedWorkerObj.instructions = instructions;
                
            } else {
                
                const position = await Position.findOne( { _id: elem.position?._id} );
                // console.log("Position is ", position)
                if (!position) {
                    return res.status(404).send({ message: "Position not found" });
                }
                // console.log(position);

                if (shift.position.toString() != position._id.toString()) {
                    activity.details.positionChanged = true;
                }
                activity.position = position._id;
                activity.oldPosition = shift.position;

                // console.log(compareTimes(shift.startTime.toString() , startTime.toString()))
                if (compareTimes(shift.startTime.toString() , startTime.toString()) != 0) {
                    // console.log('shift.startTime: ', shift.startTime);
                    // console.log('startTime: ', startTime);
                    shift.startTime = startTime;
                    activity.details.startTime = startTime
                    activity.details.startTimeChanged = true;
                };
                
                if (compareTimes(shift.endTime.toString() , endTime.toString()) != 0) {
                    shift.endTime = endTime;
                    activity.details.endTime = endTime;
                    activity.details.endTimeChanged = true;
                };

                if (shift.instructions != instructions) {
                    shift.instructions = instructions;
                    activity.details.instructions = instructions;
                    activity.details.instructionsChanged = true;
                };
                
                shift.position = position._id;
            }

            
            shifts_res.push(shift);
            // await event.save();
        }

        console.log('Length of shifts_to_remove is', shift_to_remove_Ids.length)
        if (shift_to_remove_Ids.length > 0) {
            activity.details.qtyChanged = true;
            activity.qty = req.body.shifts.length
            
            console.log('Length of all shifts is', req.body.shifts.length)
            console.log('Length of shifts_to_remove is', shift_to_remove_Ids.length)
            for (const shiftId of shift_to_remove_Ids) {
                
                // Find the shift inside the event's shifts array
                let shift = event.shifts.find(s => s._id.toString() === shiftId);
                
                if (!shift) {
                    return res.status(404).send({ message: "Shift not found" });
                };
                
                const index = event.shifts.indexOf(shift);
                event.shifts.splice(index, 1);
            }
        }
        
        // console.log('Length of new shifts is', newShiftsArray.length)
        if (newShiftsArray.length > 0) {
            activity.details.qtyChanged = true;
            activity.qty = req.body.shifts.length + newShiftsArray.length;
            console.log('Length of all shifts is', req.body.shifts.length)
            console.log('Length of new shifts is', newShiftsArray.length)
            for (const shift of newShiftsArray) {
                const { startTime, endTime, instructions } = shift;
        

                // Create the new shift object
                const newShift = {
                    _id: new mongoose.Types.ObjectId(), // Unique ID for the shift
                    position: shift.position._id,
                    startTime,
                    endTime,
                    // assignedWorkerDetails,
                    instructions,
                };
                
                // Add the new shift to the event's shifts array
                event.shifts.push(newShift);
            }
        }


        event.activityFeed.push(activity);

        await event.save();
        return res.status(200).send({ message: "Shift updated successfully", event });
        
        
        
    } catch (err) {
        if (err.name) {
            return res.status(500).json({
                status: 'error',
                message: 'An error occured while updating the shift',
                errors: err,
                errorname: err.name
            });
        }
        throw new Error("Error updating Shift");
    }
};

export const updateShiftInEvent = async function (req, res) {
    try {
        const user = req.body.user;
        const eventId = req.params.id
        const { shiftId, startTime, endTime, assignedWorker, workerStatus, assignedAt, requestedAt, confirmedAt, manuallyConfirmedAt, declinedAt , instructions, activityType } = req.body;
        
        
        // Validate that the event ID is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).send({ message: "Invalid event ID" });
        }
        
        const event = await Events.findById(eventId);
        
        if (!event) {
            return res.status(404).send({ message: "Event not found" });
        }

        // Find the shift inside the event's shifts array
        let shift = event.shifts.find(s => s._id.toString() === shiftId);
        
        // console.log(event)
        // console.log(shift)
        if (!shift) {
            return res.status(404).send({ message: "Shift not found" });
        };
        
        let assignedWorkerObj = shift.assignedWorkerDetails.find(s => s.assignedWorker.toString() === assignedWorker._id);
        
        console.log(assignedWorkerObj);
        console.log(shift.assignedWorkerDetails.length);
        if (shift.assignedWorkerDetails.length === 0) {
            // return res.status(404).send({ message: "Worker in Shift not found" });
            // console.log(assignedWorkerObj);
            // console.log(shift.assignedWorkerDetails.length);
            
            
            shift.assignedWorkerDetails.push({
                assignedWorker: assignedWorker._id,
                
            })
            // shift.assignedWorkerDetails[0].assignedWorker = assignedWorker._id;
            
            assignedWorkerObj = shift.assignedWorkerDetails.find(s => s.assignedWorker.toString() === assignedWorker._id);
            // console.log(assignedWorkerObj);
        };

        if (!assignedWorkerObj) {
            return res.status(404).send({ message: "Worker in Shift not found" });    
        };


        // Update the shift with new values
        if (workerStatus) assignedWorkerObj.workerStatus = workerStatus;
        if (requestedAt) assignedWorkerObj.requestedAt = requestedAt;
        if (assignedAt) assignedWorkerObj.assignedAt = assignedAt;
        if (manuallyConfirmedAt) assignedWorkerObj.manuallyConfirmedAt = manuallyConfirmedAt;
        if (confirmedAt) assignedWorkerObj.confirmedAt = confirmedAt;
        if (declinedAt) assignedWorkerObj.declinedAt = declinedAt;
        if (instructions) assignedWorkerObj.instructions = instructions;

        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: activityType,
            position: shift.position,
            oldPosition: null,
            worker: assignedWorker._id,
            qty : null,
            details: {
                startTime: shift.startTime,
                endTime: shift.endTime,
                instructions: null,
                positionChanged: false,
                qtyChanged: false,
                startTimeChanged: false,
                endTimeChanged: false,
                instructionsChanged: false,
            }
        };

        event.activityFeed.push(activity);


        await event.save();

        return res.status(200).send({ message: "Shift updated successfully", shift });
        
        
        
    } catch (err) {
        if (err.name) {
            return res.status(500).json({
                status: 'error',
                message: 'An error occured while updating the shift',
                errors: err,
            });
        }
        throw new Error("Error updating Shift");
    }
};

export const removeWorkerFromShiftInEvent = async function (req, res) {
    try {
        const user = req.body.user;
        const eventId = req.params.id
        const { shiftId, startTime, endTime, assignedWorker, workerStatus, assignedAt, requestedAt, confirmedAt, declinedAt , instructions } = req.body;
        
        
        // Validate that the event ID is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).send({ message: "Invalid event ID" });
        }
        
        const event = await Events.findById(eventId);
        
        if (!event) {
            return res.status(404).send({ message: "Event not found" });
        }

        // Find the shift inside the event's shifts array
        let shift = event.shifts.find(s => s._id.toString() === shiftId);
        
        // console.log(event)
        // console.log(shift)
        if (!shift) {
            return res.status(404).send({ message: "Shift not found" });
        };

        

        console.log('reached before activity')
        console.log('shift: ', shift)
        console.log('assignedWorker: ', assignedWorker)
        
        let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: 'workerRemoved',
            position: shift.position,
            oldPosition: null,
            worker: shift.assignedWorkerDetails[0].assignedWorker,
            qty : null,
            details: {
                startTime: shift.startTime,
                endTime: shift.endTime,
                instructions: null,
                positionChanged: false,
                qtyChanged: false,
                startTimeChanged: false,
                endTimeChanged: false,
                instructionsChanged: false,
            }
        };
        
        if (workerStatus == '') {
            shift.assignedWorkerDetails = []
        }
        event.activityFeed.push(activity);

        console.log('reached after activity')
        await event.save();

        return res.status(200).send({ message: "Worker removed from Shift successfully", shift });
        
        
        
    } catch (err) {
        if (err.name) {
            return res.status(500).json({
                status: 'error',
                message: 'An error occured while removing worker from the shift',
                errors: err,
            });
        }
        throw new Error("Error removing worker from the Shift");
    }
};


export const deleteShiftsInEvent = async function (req, res) {
    try {
        const user = req.body.user;
        const eventId = req.params.id
        const { shift_to_remove_Ids, total_shifts, last_shift } = req.body;
        
        // Validate that the event ID is a valid ObjectId
        if (!mongoose.Types.ObjectId.isValid(eventId)) {
            return res.status(400).send({ message: "Invalid event ID" });
        }
        
        const event = await Events.findById(eventId);
        
        if (!event) {
            return res.status(404).send({ message: "Event not found" });
        }

        console.log('last_shift: ', last_shift)
         // creating activity for frontend
         let activity = {
            date: new Date(),
            user: "676e18bbaf7aeed23c69d403",
            type: "shiftModified",
            position: last_shift?.position?._id,
            oldPosition: null,
            qty : total_shifts - 1, // qty received from frontend
            details: {
                positionChanged: false,
                qtyChanged: true,
                startTimeChanged: false,
                endTimeChanged: false,
                instructionsChanged: false,
            }
        };

        event.activityFeed.push(activity);

        for (const shiftId of shift_to_remove_Ids) {

            // Find the shift inside the event's shifts array
            let shift = event.shifts.find(s => s._id.toString() === shiftId);

            if (!shift) {
                return res.status(404).send({ message: "Shift not found" });
            };
            
            const index = event.shifts.indexOf(shift);
            event.shifts.splice(index, 1);
        }

        await event.save();

        return res.status(200).send({ message: "Shift deleted successfully", event });
        
        
        
    } catch (err) {
        if (err.name) {
            return res.status(500).json({
                status: 'error',
                message: 'An error occured while updating the shift',
                errors: err,
            });
        }
        throw new Error("Error updating Shift");
    }
}


export const searchClientInEvents = async function (req, res) {

}


export const searchClientsByName = async function (req, res) {
    try {
        const { searchString } = req.body;

        if (!searchString) {
            return res.status(400).json({
                status: 'error',
                message: 'Search string is required',
            });
        }
        
        // console.log(req.user)


        let matchingClients = [];
        let matchingClientIds = [];
        let eventQuery: any = {};
        
        // Search for clients matching the search string
        matchingClients = await Clients.find(
            { clientName: { $regex: searchString, $options: 'i' } },
            { _id: 1 }
        );

        matchingClientIds = matchingClients.map(client => client._id);
        const clientAccessId = req.user?.clientAccessId;


        // If req.user.clientAccessId is provided and valid, then only fetch events with that client
        if (req.user?.workerRole === 'client_access' && clientAccessId !== 'all') {

            if (matchingClientIds.map(id => id.toString()).includes(clientAccessId)
            ) {
                // Restrict to a single client
                eventQuery.client = clientAccessId;
            } else {
                // eventQuery.client = '';
                eventQuery._id = null;

            }

        } else {
            eventQuery.client = { $in: matchingClientIds };
        }


        // console.log('matchingClientIds: ', matchingClientIds);


        const events = await Events.find(eventQuery)
            .populate("client")
            .sort({ startTime: -1 })
            .limit(50);





        return res.status(200).json({
            status: 'success',
            message: `Found ${events.length} events for the provided client IDs`,
            clients: matchingClients,
            events: events,
        });
        
        // if (events.length > 0) {
        // } else {
        //     return res.status(404).json({
        //         status: 'error',
        //         message: 'No events found for the provided client IDs',
        //     });
        // }
    } catch (err) {
        return res.status(500).json({
            status: 'error',
            message: 'Error searching clients',
            errors: err.message,
        });
    }
};






function compareTimes(time1, time2) {
    // Convert input strings to Date objects
    const date1 = new Date(time1);
    const date2 = new Date(time2);

    // Validate the inputs
    if (isNaN(date1.getTime()) || isNaN(date2.getTime())) {
        console.log("Invalid date format. Ensure the input is in ISO 8601 format.");
    }

    // Compare the dates
    if (date1 < date2) {
        return -1; // time1 is earlier than time2
    } else if (date1 > date2) {
        return 1; // time1 is later than time2
    } else {
        return 0; // time1 and time2 are equal
    }
}

function groupSimilarShifts(event) {
    const newShifts: any[] = [];

    // Iterate over the shifts array
    event?.shifts?.forEach((shift: any) => {
      const { position, startTime, endTime } = shift;
      const positionName = position?.positionName;

      // Check if a group for similar shifts already exists
      const existingGroup = newShifts.find(
        (group) =>
          group.positionName === positionName &&
          group.startTime === startTime.toString() &&
          group.endTime === endTime.toString()
      );

      if (existingGroup) {
        // Add the current shift to the existing group
        existingGroup.shifts.push(shift);
      } else {
        // Create a new group for the current shift
        newShifts.push({
          positionName,
          startTime: startTime.toString(),
          endTime: endTime.toString() ,
          shifts: [shift],
        });
      }
    });

    // console.log('Grouped Shifts are: ', newShifts)

    return newShifts;
}

/**
 * Pending job requests for the logged-in mobile worker.
 * Finds shifts where assignedWorkerDetails.workerStatus === 'requested'
 * and assignedWorker matches the authenticated worker.
 */
export const getWorkerPendingRequests = async function (req, res) {
  try {
    const userEmail = req.user?.userName;
    if (!userEmail) {
      return res.status(401).json({ message: 'Invalid Token' }).end();
    }

    const worker = await workers.findOne({ email: userEmail }).select('_id firstName lastName email');
    if (!worker) {
      return res.status(404).json({ message: 'Worker not found' }).end();
    }

    const workerId = worker._id;

    const events = await Events.find({
      archived: { $ne: true },
      type: { $ne: 'availability' },
      'shifts.assignedWorkerDetails': {
        $elemMatch: {
          assignedWorker: workerId,
          workerStatus: 'requested',
        },
      },
    })
      .populate('client')
      .populate('shifts.position')
      .populate('shifts.assignedWorkerDetails.assignedWorker')
      .sort({ startTime: 1 });

    const requests = [];

    for (const event of events) {
      const client = event.client || {};
      const clientName = client.clientName || 'Client';
      const addressParts = [
        client.address,
        client.address2,
        client.city,
        client.state,
        client.zipCode,
      ].filter(Boolean);

      for (const shift of event.shifts || []) {
        const assignment = (shift.assignedWorkerDetails || []).find((detail) => {
          const assignedId =
            detail.assignedWorker?._id?.toString?.() ||
            detail.assignedWorker?.toString?.() ||
            '';
          return assignedId === workerId.toString() && detail.workerStatus === 'requested';
        });

        if (!assignment) continue;

        const positionName = shift.position?.positionName || 'Shift';
        const start = shift.startTime ? new Date(shift.startTime) : null;
        const end = shift.endTime ? new Date(shift.endTime) : null;
        const zone = client.timeZone || 'UTC';

        let dateLabel = '';
        let dateShort = '';
        let dayLabel = '';
        let callTimeLabel = '';
        let shiftStartsAt = '';

        if (start) {
          const startDt = DateTime.fromJSDate(start).setZone(zone);
          dateLabel = startDt.toFormat('cccc, LLLL d');
          dateShort = startDt.toFormat('LLL dd');
          dayLabel = startDt.toFormat('cccc');
          shiftStartsAt = startDt.toFormat('h:mma').toLowerCase();
        }

        if (start && end) {
          const startDt = DateTime.fromJSDate(start).setZone(zone);
          const endDt = DateTime.fromJSDate(end).setZone(zone);
          const tzAbbr = startDt.toFormat('ZZZZ');
          callTimeLabel = `${startDt.toFormat('h:mma').toLowerCase()} to ${endDt
            .toFormat('h:mma')
            .toLowerCase()} ${tzAbbr}`;
        }

        const expectedShiftHours =
          start && end
            ? Math.max(1, Math.round(((end.getTime() - start.getTime()) / 3600000) * 10) / 10)
            : 8;

        const shortName = clientName
          .split(/\s+/)
          .filter(Boolean)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase() || '')
          .join('') || 'SG';

        requests.push({
          id: `${event._id.toString()}_${shift._id.toString()}`,
          eventId: event._id.toString(),
          shiftId: shift._id.toString(),
          workerStatus: assignment.workerStatus,
          requestedAt: assignment.requestedAt || null,
          positionName,
          clientName,
          clientShort: shortName,
          dateLabel,
          dateShort,
          dayLabel,
          callTimeLabel,
          shiftStartsAt,
          expectedShiftHours,
          workerInstructions: event.workerInstructions || '',
          shiftInstructions: shift.instructions || '',
          location: {
            name: clientName,
            address: addressParts.join(', ') || 'Address unavailable',
            latitude: 40.7382,
            longitude: -74.0012,
          },
        });
      }
    }

    return res.status(200).json({
      status: 'success',
      message: 'Pending requests retrieved successfully',
      workerId: workerId.toString(),
      count: requests.length,
      requests,
    }).end();
  } catch (err) {
    console.log('getWorkerPendingRequests error:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Failed to fetch pending requests',
      error: err.message,
    }).end();
  }
};
