// Lesson 33: Aggregation Pipeline: $match, $project, $sort, $limit, $skip
// বাংলা: pipeline stage sequence এবং data flow.
db.students.aggregate([ // aggregation pipeline শুরু
  { $match: { active: true } }, // প্রথমে active student filter
  { $project: { name: 1, department: 1, age: 1, _id: 0 } }, // দরকারি field রাখো
  { $sort: { age: -1 } }, // বয়স descending
  { $skip: 0 }, // প্রথম page offset
  { $limit: 5 } // সর্বোচ্চ 5 result
]);
