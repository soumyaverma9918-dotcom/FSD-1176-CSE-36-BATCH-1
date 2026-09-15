const EvenEmitter =require("events");
class MyEmitter extends EvenEmitter{}
const event =new MyEmitter();
event.on("greet",(name)=>{
    console.log('hello Soumya');
});
event.on ("exit",()=>{
    console.log("exits mycustom event emitter..");

});

event.emit("greet","CSE36");
event.emit("EXIT");