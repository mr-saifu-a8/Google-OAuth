require('dotenv').config()
const express = require('express')
const app = require('./src/app')



app.listen(process.env.PORT, () => {
  console.log(`Server is running http://localhost:${process.env.PORT}`);
  
})