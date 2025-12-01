import jwt from 'jsonwebtoken';
import User, { IUser } from '../models/user.model';
import { redisClient } from '../config/redis';
import AppError from '../utils/appError';

const signToken = (id: string) => {
    return jwt.sign({ id }, process.env.JWT_SECRET as string, {
        expiresIn: process.env.JWT_EXPIRES_IN as any,
    });
};

const createSession = async (userId: string, token: string) => {
    // Store session in Redis with same expiry as JWT
    await redisClient.set(`session:${userId}`, token, {
        EX: 3600, // 1 hour, matches JWT_EXPIRES_IN=1h
    });
};

export const register = async (userData: Partial<IUser>) => {
    const newUser = await User.create(userData);
    const token = signToken(newUser._id.toString());
    await createSession(newUser._id.toString(), token);

    // Remove password from output
    newUser.password = undefined as any;

    return { user: newUser, token };
};

export const login = async (email: string, password: string) => {
    // 1) Check if email and password exist
    if (!email || !password) {
        throw new AppError('Please provide email and password', 400);
    }

    // 2) Check if user exists && password is correct
    const user = await User.findOne({ email }).select('+password');

    if (!user || !(await user.comparePassword(password))) {
        throw new AppError('Incorrect email or password', 401);
    }

    // 3) If everything ok, send token to client
    const token = signToken(user._id.toString());
    await createSession(user._id.toString(), token);

    user.password = undefined as any;
    return { user, token };
};

export const logout = async (userId: string) => {
    await redisClient.del(`session:${userId}`);
};
