db.topics.find({ date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") } });
db.tasks.find({ date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") } });

db.company_drives.find({ date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") } });


db.company_drives.aggregate([
  { $lookup: { from: "users", localField: "attended_students", foreignField: "_id", as: "students" } }
]);


db.codekata.aggregate([
  { $lookup: { from: "users", localField: "user_id", foreignField: "_id", as: "user" } },
  { $project: { _id: 0, name: { $arrayElemAt: ["$user.name", 0] }, problems_solved: 1 } }
]);

db.mentors.find({ $expr: { $gt: [ { $size: "$mentees" }, 15 ] } });


db.attendance.aggregate([
  { $match: { date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") }, status: "absent" } },
  { $lookup: {
      from: "tasks",
      let: { userId: "$user_id" },
      pipeline: [
        { $match: { $expr: {
            $and: [
              { $eq: ["$user_id", "$$userId"] },
              { $gte: ["$date", ISODate("2020-10-15")] },
              { $lte: ["$date", ISODate("2020-10-31")] },
              { $eq: ["$submitted", false] }
            ]
          }}
        }
      ],
      as: "unsubmitted_tasks"
    }
  },
  { $match: { "unsubmitted_tasks.0": { $exists: true } } },
  { $count: "users_absent_and_not_submitted_tasks" }
]);
