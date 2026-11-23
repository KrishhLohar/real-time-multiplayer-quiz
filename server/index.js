import express from 'express';import http from 'node:http';import {WebSocketServer} from 'ws';import {fileURLToPath} from 'node:url';import path from 'node:path';import {Rooms} from './rooms.js';
export async function start({port=8088,host='127.0.0.1',roundMs=20000}={}){
 const app=express(),server=http.createServer(app),rooms=new Rooms({roundMs});
 const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
 app.use(express.static(path.join(root,'dist')));app.get('/health',(_req,res)=>res.json({status:'ok',rooms:rooms.rooms.size}));
 const wss=new WebSocketServer({server,maxPayload:4096});const peers=new Set();
 wss.on('connection',(ws,req)=>{const origin=req.headers.origin;if(origin&&!['http://127.0.0.1:8088','http://localhost:8088',`http://127.0.0.1:${server.address().port}`].includes(origin)){ws.close(1008,'Origin not allowed');return;}if(peers.size>=200){ws.close(1013,'Server full');return;}const peer={open:true,send:data=>{if(ws.readyState===1)ws.send(JSON.stringify(data));},room:null};peers.add(peer);let count=0,windowStart=Date.now();ws.on('message',raw=>{if(Date.now()-windowStart>10000){count=0;windowStart=Date.now();}if(++count>60){ws.close(1008,'Too many messages');return;}try{rooms.handle(peer,JSON.parse(raw.toString()));}catch(e){peer.send({type:'error',message:e.message});}});ws.on('close',()=>{peer.open=false;rooms.disconnect(peer);peers.delete(peer);});ws.on('error',()=>{});});
 const timer=setInterval(()=>rooms.tick(),100);await new Promise(resolve=>server.listen(port,host,resolve));
 console.log(`Quiz Rooms: http://${host}:${server.address().port}`);
 return{server,rooms,wss,close:async()=>{clearInterval(timer);for(const ws of wss.clients)ws.terminate();await new Promise(resolve=>wss.close(resolve));await new Promise(resolve=>server.close(resolve));}};
}
if(process.argv[1]===fileURLToPath(import.meta.url))start().catch(e=>{console.error(e);process.exit(1);});
