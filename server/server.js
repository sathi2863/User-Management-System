
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

dotenv.config();
//mongodb connection
mongoose.connect(process.env.MONGODB_URL.replace("<DB_PASSWORD>", process.env.DATABASE_PASSWORD))
.then(() => {
  console.log("MongoDB Connected Successfully");
})
.catch((error) => {
  console.log("MongoDB Connection Error:", error);
  process.exit(1);
});


const PORT = 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});