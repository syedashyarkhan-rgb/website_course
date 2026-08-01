// var createError = require('http-errors');
require("dotenv").config();
var express = require('express');
var mysql = require("mysql");
var cors = require("cors");


var fileUpload = require("express-fileupload");
var path = require("path");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// const JWT_SECRET = "itsawk_secret_key";
const JWT_SECRET = process.env.JWT_SECRET;

const verifyToken = require("./middleware/verifyToken");
const isAdmin = require("./middleware/isAdmin");




var mongoose = require("mongoose");
// mongoose
  
//   .connect("mongodb+srv://coding:ashyar12@cprogramming.aipe0wu.mongodb.net/jobPortal?retryWrites=true&w=majority")
mongoose.connect(process.env.MONGO_URI)
  .then((res) => console.log("Connected to DB"))
  .catch((err) => console.log(err));

// var path = require('path');
// var cookieParser = require('cookie-parser');
// var logger = require('morgan');

// var indexRouter = require('./routes/index');
// var usersRouter = require('./routes/users');

var app = express();

// view engine setup
// app.set('views', path.join(__dirname, 'views'));
// app.set('view engine', 'jade');

// app.use(logger('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(fileUpload());
// app.use(cookieParser());
// app.use(cookieParser());
// app.use(express.static(path.join(__dirname, 'public')));

/////////////////////////////////////////////////////////////////////////
// const db = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: '',
//   database: 'projectcourses'
// });

// db.connect((err) => {
//   if (err) {
//       throw err;
//   }
//   console.log('MySql Connected...');
// });
app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});


/////////////////////////- MONGO DB CONNECTIONS -///////////////////////////////////
///////////////////////////////////////HERO////////////////////////////////////////////
const HeroSchema = new mongoose.Schema({
  title:String,
  icon:String,
  
},{collection: "heros"});

const Hero = mongoose.model("heros",HeroSchema);


app.post("/mheros",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  var mtitle = req.body.title;
  var targeticon = req.files.iconpic;
  var micon = targeticon.name;
  
  
  
  const Mainicon = path.join(__dirname,"../frontend","public","images",micon);

  targeticon.mv(Mainicon,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Hero({title:mtitle,icon:micon});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

/////////////////////////////////////COURSES///////////////////////////////////
const CourseSchema = new mongoose.Schema({
  src:String,
  title:String,
  subtitle:String,
  subsrc:String,
  name:String,
  price:String,
  author:String,
  
},{collection: "popularcourses"});

const Course = mongoose.model("popularcourses",CourseSchema);


app.post("/mcourse", verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var targetimg = req.files.img;
  var img = targetimg.name;
  var name = req.body.name;
  var price = req.body.price;
  var author = req.body.author;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);

  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Course({src:pic,title:title,subtitle:subtitle,subsrc:img,name:name,price:price,author:author});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});


/////////////////////////REG///////////////////////////////
const studentSchema = new mongoose.Schema({
  title:String,
  paragraph:String,
  address:String
},{collection: "users"});

const User = mongoose.model("users",studentSchema);


app.post("/regapi",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  var mtitle = req.body.title;
  var mpara = req.body.para;
  var mlink = req.body.link;
  
  


 const user = new User({title:mtitle,paragraph:mpara,address:mlink});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});
/////////////////////////END///////////////////////////////////

////////////////////////SERVICES ////////////////////////////
const ServiceSchema = new mongoose.Schema({
  src:String,
  title:String,
  para:String
},{collection: "service"});

const Service = mongoose.model("service",ServiceSchema);


app.post("/mservice",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   var targetpic = req.files.pic;
  var pic = targetpic.name;
  var heading = req.body.heading;
  var para = req.body.para;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Service({src:pic,title:heading,para:para});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});


///////////////////////////END////////////////////////////////

//////////////////////TESTIMONIALS ///////////////////////////
const TestimonialSchema = new mongoose.Schema({
  comma:String,
  para:String,
  src:String,
  title:String,
  subtitle:String
},{collection: "testimonials"});

const Testimonial = mongoose.model("testimonials",TestimonialSchema);


app.post("/mtestimonial",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
 
  var comma = req.body.comma;
  var para = req.body.para;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Testimonial({comma:comma,para:para,src:pic,title:title,subtitle:subtitle});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});


///////////////////////////EMD/////////////////////////////////////

///////////////////////// EVENT //////////////////////////////////
const EventSchema = new mongoose.Schema({
  number:String,
  month:String,
  title:String,
  subtitle:String,
  para:String,
  src:String
},{collection: "event"});

const Event = mongoose.model("event",EventSchema);


app.post("/mevent",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
 
  var number = req.body.number;
  var month = req.body.month;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var para = req.body.para;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Event({number:number,month:month,title:title,subtitle:subtitle,para:para,src:pic});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

//////////////////////////END ////////////////////////////////////


//////////////////////////////END ///////////////////////

////////////////////////////NEWS /////////////////////////////////
////////////////////////////NEWSPOST//////////////////////////////
const NewspostSchema = new mongoose.Schema({
  src:String,
  number:String,
  month:String,
  title:String,
  subtitle:String,
  slash:String,
  comment:String,
  para:String,
  button:String,
  category:String
},{collection: "newspost"});

const Newspost = mongoose.model("newspost",NewspostSchema);


app.post("/mnewspost",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
 var targetpic = req.files.pic;
  var pic = targetpic.name;
  var number = req.body.number;
  var month = req.body.month;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var slash = req.body.slash;
  var comment = req.body.comment;
  var para = req.body.para;
  var button = req.body.button;
  var category = req.body.category;
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Newspost({src:pic,number:number,month:month,title:title,subtitle:subtitle,slash:slash,comment:comment,para:para,button:button,category:category});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});
/////////////////////////END ////////////////////////////////////////

/////////////////////////LATESTNEWS///////////////////////////////////
const LatestnewsSchema = new mongoose.Schema({
  src:String,
  title:String,
  subtitle:String,
  comment:String,
  
  
},{collection: "latestnews"});

const Latestnews = mongoose.model("latestnews",LatestnewsSchema);


app.post("/mlatestnews",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
   
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var comment = req.body.comment;
  
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Latestnews({src:pic,title:title,subtitle:subtitle,comment:comment});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});
/////////////////END ///////////////////////////////

////////////////CONTACT ////////////////////////////
const ContactSchema = new mongoose.Schema({
  heading:String,
  para:String,
  icon1:String,
  location:String,
  icon2:String,
  number:String,
  icon3:String,
  message:String
  
  
},{collection: "contact"});

const Contactmain = mongoose.model("contact",ContactSchema);


app.post("/mcontact",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  var heading = req.body.heading; 
  var para = req.body.para; 
  var targeticon1 = req.files.icon1;
  var icon1 = targeticon1.name;
  var location = req.body.location;
  var targeticon2 = req.files.icon2;
  var icon2 = targeticon2.name;
  var number = req.body.number;
  var targeticon3 = req.files.icon3;
  var icon3 = targeticon3.name;
  var message = req.body.message;
  
  
  
  const Mainicon1 = path.join(__dirname,"../frontend","public","images",icon1);

  targeticon1.mv(Mainicon1,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainicon2 = path.join(__dirname,"../frontend","public","images",icon2);

  targeticon2.mv(Mainicon2,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainicon3 = path.join(__dirname,"../frontend","public","images",icon3);

  targeticon3.mv(Mainicon3,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Contactmain({heading:heading,para:para,icon1:icon1,location:location,icon2:icon2,number:number,icon3:icon3,message:message});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});
//////////////////////////////////////TEACHER //////////////////////////////////
const TeacherSchema = new mongoose.Schema({
  number:String,
  src:String,
  title:String,
  name:String,
  icon1:String,
  icon2:String,
  icon3:String,
  icon4:String,
  icon5:String
  
  
},{collection: "teacher"});

const Teacher = mongoose.model("teacher",TeacherSchema);


app.post("/mteacher",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  var number = req.body.number; 
  var targetsrc = req.files.src;
  var src = targetsrc.name;
  var title = req.body.title; 
  var name = req.body.name; 
  var icon1 = req.body.icon1; 
  var icon2 = req.body.icon2; 
  var icon3 = req.body.icon3; 
  var icon4 = req.body.icon4; 
  var icon5 = req.body.icon5; 

  
  
  
  const mainsrc = path.join(__dirname,"../frontend","public","images",src);

  targetsrc.mv(mainsrc,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new Teacher({number:number,src:src,title:title,name:name,icon1:icon1,icon2:icon2,icon3:icon3,icon4:icon4,icon5:icon5});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});

/////////////////////////////teacher become /////////////////////////

const TeacherBecomeSchema = new mongoose.Schema({
  title:String,
  para:String,
  button:String,
  src:String,
 
  
  
},{collection: "teacherbecome"});

const TeacherBecome = mongoose.model("teacherbecome",TeacherBecomeSchema);


app.post("/mbecome",verifyToken, isAdmin,(req,res)=>{
  // console.log(req.body);
  console.log("Itls Working");
  var title = req.body.title; 
  var para = req.body.para; 
  var button = req.body.button; 
  var targetsrc = req.files.src;
  var src = targetsrc.name;
  

  
  
  
  const mainsrc = path.join(__dirname,"../frontend","public","images",src);

  targetsrc.mv(mainsrc,(err)=>{
    if(err)
      console.log(err);
  
  })


 const user = new TeacherBecome({title:title,para:para,button:button,src:src,});

  user.save()
  .then(() => {
    res.json({ message: "Job added successfully to the database" });
  })
  .catch((err) => {
    res.status(400).json(err);
  });


});



///////////////////////END /////////////////////////////

/////////////////////////API CALL//////////////////////////////////////
///////////////////////// HEROS//////////////////////////////////////

app.get("/mallheros",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const allHeros = await Hero.find({});
  res.send({status: "OK",data:allHeros});
  
});

///////////////delete///////////////////////////
app.delete("/herodel/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Hero.deleteOne({ _id: id })
});

  //  update hero ////////////////////////////////////////

app.get("/msinglehero/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleHero = await Hero.findOne({ _id})
  
  console.log("Edit Page"+singleHero);
  res.send(singleHero);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatehero",verifyToken, isAdmin, async(req,res)=>{

  var title = req.body.title; 
  var targeticon = req.files.iconpic;
  var micon = targeticon.name;
  var _id = req.body.id;
  
  console.log("Working Hero")
  
    const Mainicon = path.join(__dirname,"../frontend","public","images",micon);

  targeticon.mv(Mainicon,(err)=>{
    if(err)
      console.log(err);
  
      }); 


      
    const updatedUser = await Hero.findByIdAndUpdate(
            _id, 
            {title: title, icon: micon}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});


///////////////////////////COURSES////////////////////////////////////
app.get("/selectedcourses",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const scourses = await Course.find({}).limit(3);
  res.send({status: "OK",data:scourses});
  
});

app.get("/allcourses",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const allCourse = await Course.find({});
  res.send({status: "OK",data:allCourse});
  
});

app.get("/findcourses/:search",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});
  const search=req.params.search;

  const allCourse = await Course.find({
    title:{
      $regex:search,
      $options:"i"
    }
  });
  res.send({status: "OK",data:allCourse});
  
});
///////////////////delete ////////////////////////
app.delete("/coursedel/:ind", verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Course.deleteOne({ _id: id })
});

////////////////////////////////update  course /////////////////////////////
app.get("/msinglecourse/:id", verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleCourse = await Course.findOne({ _id})
  
  console.log("Edit Page"+singleCourse);
  res.send(singleCourse);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatecourse",verifyToken, isAdmin, async(req,res)=>{
  
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var targetimg = req.files.img;
  var img = targetimg.name;
  var name = req.body.name;
  var price = req.body.price;
  var author = req.body.author;
  var _id = req.body.id;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainimg = path.join(__dirname,"../frontend","public","images",img);

  targetimg.mv(Mainimg,(err)=>{
    if(err)
      console.log(err);
  
  })
   
    const updatedUser = await Course.findByIdAndUpdate(
            _id, 
            {src: pic, title: title, subtitle:subtitle,subsrc:img,name:name,price:price,author:author}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});

/////////////////////////////////////////////////////////////////

////////////////////////register ////////////////////////////////
app.get("/mregister",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const allRegister = await User.find({});
  res.send({status: "OK",data:allRegister});
  
});

//////////////////////DELETE /////////////////////////////////
app.delete("/registerdel/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await User.deleteOne({ _id: id })
});
//////////////////////////////update register ///////////////////////////
app.get("/msingleregister/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleregister = await User.findOne({ _id})
  
  console.log("Edit Page"+singleregister);
  res.send(singleregister);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updateregister",verifyToken, isAdmin, async(req,res)=>{

   var mtitle = req.body.title;
  var mpara = req.body.para;
  var mlink = req.body.link;
  var _id = req.body.id;


      
    const updatedUser = await User.findByIdAndUpdate(
            _id, 
            {title: mtitle, paragraph: mpara,address:mlink}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});
////////////////////////////////////////////////////////////////

/////////////////////////SERVICES ./////////////////////////////
app.get("/mservice",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const allService = await Service.find({});
  res.send({status: "OK",data:allService});
  
});
///////////////////////////////delete /////////////////////////
app.delete("/servicedel/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Service.deleteOne({ _id: id })
});
///////////////////////update register ///////////////////////

app.get("/msingleservice/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleservice = await Service.findOne({ _id})
  
  console.log("Edit Page"+singleservice);
  res.send(singleservice);
  // res.send({status: "OK",data:singleHero});

  
});
  
app.post("/updateservice",verifyToken, isAdmin, async(req,res)=>{

   var targetpic = req.files.pic;
  var pic = targetpic.name;
 
  var heading = req.body.heading;
  var para = req.body.para;
  var _id = req.body.id;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


      
    const updatedUser = await Service.findByIdAndUpdate(
            _id, 
            {src: pic, title: heading, para:para}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});

//////////////////////////////////////////////////////////

///////////////////////testimonials //////////////////////
app.get("/mTestimonial",async(req,res)=>{
  //const user = new User({name: "Asad",age:21,contact:"3242342"});

  const allTestimonial = await Testimonial.find({});
  res.send({status: "OK",data:allTestimonial});
  
});
//////////////////////////////DELETE /////////////////////
app.delete("/delTestimonial/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Testimonial.deleteOne({ _id: id })
});
///////////////////////////update ///////////////////////////
app.get("/msingletestimonial/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singletestimonial= await Testimonial.findOne({ _id})
  
  console.log("Edit Page"+singletestimonial);
  res.send(singletestimonial);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatetestimonial", verifyToken, isAdmin, async(req,res)=>{

  var comma = req.body.comma;
  var para = req.body.para;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var _id = req.body.id;
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


      
    const updatedUser = await Testimonial.findByIdAndUpdate(
            _id, 
            {comma: comma, para: para, src:pic,title:title,subtitle:subtitle}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});
////////////////////////////////////////////////////////////

///////////////////////////EVENT ////////////////////////////
app.get("/mevent",async(req,res)=>{
  

  const allEvent = await Event.find({});
  res.send({status: "OK",data:allEvent});
  
});

///////////////////////////////////////////////delete ////////////////////
app.delete("/delevent/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Event.deleteOne({ _id: id })
});
////////////////////////////update event///////////////////////
app.get("/msingleevent/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleevent= await Event.findOne({ _id})
  
  console.log("Edit Page"+singleevent);
  res.send(singleevent);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updateevent",verifyToken, isAdmin, async(req,res)=>{

  var number = req.body.number;
  var month = req.body.month;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var para = req.body.para;
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var _id=req.body.id
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })


      
    const updatedUser = await Event.findByIdAndUpdate(
            _id, 
            {number: number, month: month, title:title,subtitle:subtitle,para:para,src:pic}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});
////////////////////////////////////////////////////////////

///////////////////////////////////NEWS .///////////////////////

//////////////////////////////NEWSPOST /////////////////////////
app.get("/mnewspost",async(req,res)=>{
  

  const allNews = await Newspost.find({});
  res.send({status: "OK",data:allNews});
  
});
////////////////////////////////delete /////////////////////////
app.delete("/delnewspost/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Newspost.deleteOne({ _id: id })
});

/////////////////////////update newspost //////////////////////
app.get("/msinglenewspost/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlenewspost= await Newspost.findOne({ _id})
  
  console.log("Edit Page"+singlenewspost);
  res.send(singlenewspost);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatenewspost",verifyToken, isAdmin, async(req,res)=>{
  var targetpic = req.files.pic;
  var pic = targetpic.name;
  var number = req.body.number;
  var month = req.body.month;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var slash = req.body.slash;
  var comment = req.body.comment;
  var para = req.body.para;
  var button = req.body.button;
  var category = req.body.category;
  var _id=req.body.id
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })

        
    const updatedUser = await Newspost.findByIdAndUpdate(
            _id, 
            {src: pic, number: number, month:month,title:title,subtitle:subtitle,slash:slash,comment:comment,para:para,button:button,category:category}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});
////////////////////////////////////////////////////////////


/////////////////LATESTNEW .....////////////////////
app.get("/mlatestnews",async(req,res)=>{
  

  const allLatestnews = await Latestnews.find({});
  res.send({status: "OK",data:allLatestnews});
  
});
///////////////////////////delete ///////////////////////
app.delete("/delLatestnews/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Latestnews.deleteOne({ _id: id })
});
/////////////////////////update //////////////////////////
app.get("/msinglelatestnews/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlelatestnews= await Latestnews.findOne({ _id})
  
  console.log("Edit Page"+singlelatestnews);
  res.send(singlelatestnews);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatelatestnews",verifyToken, isAdmin, async(req,res)=>{
  
   var targetpic = req.files.pic;
  var pic = targetpic.name;
  var title = req.body.title;
  var subtitle = req.body.subtitle;
  var comment = req.body.comment;
  var _id=req.body.id
  
  
  
  const Mainpic = path.join(__dirname,"../frontend","public","images",pic);

  targetpic.mv(Mainpic,(err)=>{
    if(err)
      console.log(err);
  
  })
   
    const updatedUser = await Latestnews.findByIdAndUpdate(
            _id, 
            {src: pic, title: title, subtitle:subtitle,comment:comment}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});

/////////////////////////////////////////////////////////

/////////////////////////contact /////////////////////////
app.get("/mcontact",async(req,res)=>{
  

  const allContact = await Contactmain.find({});
  res.send({status: "OK",data:allContact});
  
});

//////////////////////////////////delete /////////////////////////
app.delete("/delcontact/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Contactmain.deleteOne({ _id: id })
});

/////////////////////////////////update //////////////////////////
app.get("/msinglecontact/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlecontact= await Contactmain.findOne({ _id})
  
  console.log("Edit Page"+singlecontact);
  res.send(singlecontact);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updatecontact",verifyToken, isAdmin, async(req,res)=>{
  
  var heading = req.body.heading; 
  var para = req.body.para; 
  var targeticon1 = req.files.icon1;
  var icon1 = targeticon1.name;
  var location = req.body.location;
  var targeticon2 = req.files.icon2;
  var icon2 = targeticon2.name;
  var number = req.body.number;
  var targeticon3 = req.files.icon3;
  var icon3 = targeticon3.name;
  var message = req.body.message;
  var _id=req.body.id
  
  
  
  const Mainicon1 = path.join(__dirname,"../frontend","public","images",icon1);

  targeticon1.mv(Mainicon1,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainicon2 = path.join(__dirname,"../frontend","public","images",icon2);

  targeticon2.mv(Mainicon2,(err)=>{
    if(err)
      console.log(err);
  
  })
  const Mainicon3 = path.join(__dirname,"../frontend","public","images",icon3);

  targeticon3.mv(Mainicon3,(err)=>{
    if(err)
      console.log(err);
  
  })

   
    const updatedUser = await Contactmain.findByIdAndUpdate(
            _id, 
            {heading: heading, para: para, icon1:icon1,location:location,icon2:icon2,number:number,icon3:icon3,message:message}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});

////////////////////////////////TEACHEER /////////////////////////
app.get("/mteacher",async(req,res)=>{
  

  const allteacher = await Teacher.find({});
  res.send({status: "OK",data:allteacher});
  
});
///////////////////////////DELETE /////////////////
app.delete("/delteacher/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await Teacher.deleteOne({ _id: id })
});
///////////////////////////update ////////////////////////////////
app.get("/msingleteacher/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singleteacher= await Teacher.findOne({ _id})
  
  console.log("Edit Page"+singleteacher);
  res.send(singleteacher);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updateteacher",verifyToken, isAdmin, async(req,res)=>{
  
  var number = req.body.number; 
  var targetsrc = req.files.src;
  var src = targetsrc.name;
  var title = req.body.title; 
  var name = req.body.name; 
  var icon1 = req.body.icon1; 
  var icon2 = req.body.icon2; 
  var icon3 = req.body.icon3; 
  var icon4 = req.body.icon4; 
  var icon5 = req.body.icon5; 
  var _id=req.body.id

  
  
  
  const mainsrc = path.join(__dirname,"../frontend","public","images",src);

  targetsrc.mv(mainsrc,(err)=>{
    if(err)
      console.log(err);
  
  })

    const updatedUser = await Teacher.findByIdAndUpdate(
            _id, 
            {number: number, src: src, title:title, name:name, icon1:icon1, icon2:icon2, icon3:icon3, icon4:icon4, icon5:icon5}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});


///////////////////////////////teacher become ////////////////////
app.get("/mbecome",async(req,res)=>{
  

  const allbecome = await TeacherBecome.find({});
  res.send({status: "OK",data:allbecome});
  
});
//////////////////////////////delete /////////////////
app.delete("/delbecome/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await TeacherBecome.deleteOne({ _id: id })
});
///////////////////////////////update ///////////////////////////////
app.get("/msinglebecome/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const singlebecome= await TeacherBecome.findOne({ _id})
  
  console.log("Edit Page"+singlebecome);
  res.send(singlebecome);
  // res.send({status: "OK",data:singleHero});

  
});

app.post("/updateteacherbecome",verifyToken, isAdmin, async(req,res)=>{
  
  var title = req.body.title; 
  var para = req.body.para; 
  var button = req.body.button; 
  var targetsrc = req.files.src;
  var src = targetsrc.name;
  var _id=req.body.id
  

  
  
  
  const mainsrc = path.join(__dirname,"../frontend","public","images",src);

  targetsrc.mv(mainsrc,(err)=>{
    if(err)
      console.log(err);
  
  })

    const updatedUser = await TeacherBecome.findByIdAndUpdate(
            _id, 
            {title: title, para: para, button:button, src:src}, 
            { 
                new: true,          // Crucial: returns the freshly updated document
                runValidators: true // Ensures the data adheres to your Mongoose schema rules
            }
        );

  // res.send({status: "OK",data:singleHero});

  
});




app.get("/listuser",async(req,res)=>{
  

  const userlist = await AccountModel.find({});
  res.send({status: "OK",data:userlist});
  
});
app.delete("/userdel/:ind",verifyToken, isAdmin, async(req,res)=>{
  const id=req.params.ind;
  console.log(id);
  
  await AccountModel.deleteOne({ _id: id })
});


app.get("/msingleuser/:id",verifyToken, isAdmin, async(req,res)=>{
  const _id=req.params.id;
  const account= await AccountModel.findOne({ _id})
  
  console.log("Edit Page"+account);
  res.send(account);
  // res.send({status: "OK",data:singleHero});

  
});




//////////////////////register login ///////////////////////////////////


const RegisterSchema = new mongoose.Schema({
  name: String,
  password: String,
  email: String,
  role: {
    type: String,
    default: "user"
  }
});

// collection name = "accounts"
const AccountModel = mongoose.model("accounts", RegisterSchema);


app.post("/userregister", async (req, res) => {

    const { name, password, email } = req.body;

    try {

        const hashPassword = await bcrypt.hash(password, 10);

        const newAccount = new AccountModel({
         name,
         email,
         password: hashPassword,
         role: "user"
});

        await newAccount.save();

        res.json({ success: true });

    } catch (err) {

        console.log(err);

        res.json({ success: false });

    }

});

  
// app.post("/userregister", (req, res) => {
//   const { name, password, email } = req.body;

//   const newAccount = new AccountModel({
//     name,
//     password,
//     email
//   });

//   newAccount.save()
//     .then(() => {
//       res.json({ success: true });
//     })
//     .catch((err) => {
//       console.log(err);
//       res.json({ success: false });
//     });
// });
/////////////////login /////////////////////////
// app.post("/mlogin", async (req, res) => {
//   const { name, password } = req.body;

//   try {
//     const account = await AccountModel.findOne({ name, password });

//     if (!account) {
//       return res.json({
//         success: false,
//         message: "Invalid credentials"
//       });
//     }

//     console.log("Login success:", account);

//     return res.json({
//       success: true,
//       account
//     });

//   } catch (error) {
//     console.log(error);
//     return res.json({ success: false });
//   }
// });


















// app.post("/mlogin", async (req, res) => {
//   const { name, password } = req.body;

//   try {
//     const account = await AccountModel.findOne({ name, password });

//     if (!account) {
//       return res.json({
//         success: false,
//         message: "Invalid credentials"
//       });
//     }

//     console.log("Login success:", account);

//     // ✅ TOKEN GENERATE (simple)
//     const token = "abc123xyz";

//     return res.json({
//       success: true,
//       token: token   // ✅ IMPORTANT (frontend ke liye)
//     });

//   } catch (error) {
//     console.log(error);
//     return res.json({ success: false });
//   }
// });

app.post("/mlogin", async (req, res) => {

    const { name, password } = req.body;

    try {

        const account = await AccountModel.findOne({ name });

        if (!account) {

            return res.json({

                success: false,

                message: "Invalid Name"

            });

        }

        const match = await bcrypt.compare(password, account.password);

        if (!match) {

            return res.json({

                success: false,

                message: "Wrong Password"

            });

        }

        const token = jwt.sign(

            {

                id: account._id,

                role: account.role

            },

            JWT_SECRET,

            {

                expiresIn: "1d"

            }

        );

        return res.json({

            success: true,

            token,

            role: account.role

        });

    }

    catch (error) {

        console.log(error);

        return res.json({

            success: false

        });

    }

});
































// app.post("/mlogin", async (req, res) => {
//   const { name, password } = req.body;

//   try {
//     const account = await Account.findOne({ name, password });

//     if (!account) {
//       return res.json({
//         success: false,
//         message: "Invalid credentials"
//       });
//     }

//     console.log("Login success:", account);

//     return res.json({
//       success: true,
//       account
//     });

//   } catch (error) {
//     console.log(error);
//     return res.json({ success: false });
//   }
// });


// app.use('/', indexRouter);
// app.use('/users', usersRouter);

// catch 404 and forward to error handler
// app.use(function(req, res, next) {
//   next(createError(404));
// });

// error handler
// app.use(function(err, req, res, next) {
//   // set locals, only providing error in development
//   res.locals.message = err.message;
//   res.locals.error = req.app.get('env') === 'development' ? err : {};

//   // render the error page
//   res.status(err.status || 500);
//   res.render('error');
// });

module.exports = app;
