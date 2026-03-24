import express from "express"
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import {z} from "zod";
import { prisma } from "./db";


const app = express();
app.use(cors());
app.use(express.json());

const JWT_SECRET = process.env.JWT_SECRET || "manosh0987654321";

// -- validation schema
const signupSchema = z.object({
    username: z.string().min(3).max(20),
    password: z.string().min(3).max(20).regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, "Must include uppercase, lowercase, and number"),
    gender: z.enum(["Male", "Female", "other"]),
    channelName: z.string().min(1).max(20)
})

const signinScema = z.object({
    username: z.string(),
    password: z.string()
})

const uploadSchema = z.object({
    videoUrl: z.url(),
    thumbnail: z.url()
})



// Auth 
app.post("/api/signup", async (req, res) => {
    const parsed = signupSchema.safeParse(req.body);

    if(!parsed.success) {
        res.status(400).json({
            error: parsed.error.message
        });
        return ;
    }

    const { username , password , gender , channelName } = parsed.data;

    const existing = await prisma.user.findFirst({ where: { username}});

    if(existing) {
        res.status(409).json({
            error: "usename already taken"
        });
        return;
    }

    const harsedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: { username, password: harsedPassword, gender, channelName},
    })

    const token = jwt.sign({ userId: user.id} , JWT_SECRET)

    res.status(201).json({
        token , userId : user.id
    })

})

app.post("/api/signin", async (req, res ) => {
    const parsed = signinScema.safeParse(req.body);

    if(!parsed.success) {
        res.status(400).json({
            error: parsed.error.message
        })
        return;
    }

    const { username , password } = parsed.data;

    const user = await prisma.user.findFirst({ where: {username}});
    if(!user){
        res.status(401).json({
            error: "Invalid creadentials"
        })
        return;
    }

    const valid = await bcrypt.compare(password , user.password);
    if(!valid){
        res.status(401).json({
            error: "invalid creadentials"
        })
        return
    };

    const token = jwt.sign({
        userId: user.id
    } , JWT_SECRET)

    res.json({
        token , userId : user.id
    })
})

// -- video--

app.get("/api/videos", async (_req, res) => {
    const videos = await prisma.uploads.findMany({
      include: { user: { select: { id: true, channelName: true, profilePicture: true } } },
      orderBy: { createdAt: "desc" },
    });
    res.json(videos);
  });
  
  app.get("/api/videos/:id", async (req, res) => {
    const video = await prisma.uploads.findUnique({
      where: { id: req.params.id },
      include: { user: { select: { id: true, channelName: true, profilePicture: true, subcriberCount: true } } },
    });
    if (!video) { res.status(404).json({ error: "Video not found" }); return; }
    res.json(video);
  });
  

