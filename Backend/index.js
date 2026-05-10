import express from "express";
import cors from "cors";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { PrismaClient } from "./node_modules/@prisma/client/.prisma/client/index.js";
import { z } from "zod";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authorization header missing or malformed" });
  }

  const token = authHeader.replace("Bearer ", "");
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
};

const signupSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
  gender: z.enum(["Male", "Female", "Others"]),
  channelName: z.string().min(3),
  Banner: z.string().url().optional(),
  profilePicture: z.string().url().optional(),
  description: z.string().optional(),
});

const signinSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

const uploadSchema = z.object({
   title: z.string().optional(),
  videoUrl: z.string().url(),
  thumbnailUrl: z.string().url(),
});

app.post("/signup", async (req, res) => {
  try {
    const data = signupSchema.parse(req.body);
    const existingUser = await prisma.user.findUnique({ where: { username: data.username } });
    if (existingUser) {
      return res.status(409).json({ error: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
      data: {
        username: data.username,
        password: hashedPassword,
        gender: data.gender,
        channelName: data.channelName,
        Banner: data.Banner,
        profilePicture: data.profilePicture,
        description: data.description,
      },
      select: {
        id: true,
        username: true,
        gender: true,
        channelName: true,
        Banner: true,
        profilePicture: true,
        subscribers: true,
        description: true,
      },
    });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    return res.status(201).json({ user, token });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(500).json({ error: "Signup failed" });
  }
});

app.post("/signin", async (req, res) => {
  try {
    const data = signinSchema.parse(req.body);
    const user = await prisma.user.findUnique({ where: { username: data.username } });
    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const passwordMatches = await bcrypt.compare(data.password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: "7d" });
    return res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        channelName: user.channelName,
        profilePicture: user.profilePicture,
      },
    });
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(500).json({ error: "Signin failed" });
  }
});

app.get("/videos", async (_req, res) => {
  const videos = await prisma.uploads.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          channelName: true,
          profilePicture: true,
        },
      },
    },
  });
  return res.json(videos);
});

app.get("/videos/:id", async (req, res) => {
  const { id } = req.params;
  const video = await prisma.uploads.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          channelName: true,
          profilePicture: true,
        },
      },
    },
  });

  if (!video) {
    return res.status(404).json({ error: "Video not found" });
  }

  return res.json(video);
});

app.post("/videos", authMiddleware, async (req, res) => {
  try {
    const data = uploadSchema.parse(req.body);
    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ error: "User authentication required" });
    }

    const upload = await prisma.uploads.create({
      data: {
        videoUrl: data.videoUrl,
        title: data.title || "Untitled Video",
        thumbnailUrl: data.thumbnailUrl,
        userId,
      },
    });

    return res.status(201).json(upload);
  } catch (error) {
    if (error instanceof Error && error.name === "ZodError") {
      return res.status(400).json({ error: error.errors });
    }
    return res.status(500).json({ error: "Failed to upload video" });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});

