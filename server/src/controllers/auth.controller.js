import { User } from "../models/User.js";
import {
  loginUser,
  refreshUserSession,
  logoutUser,
} from "../services/auth.service.js";
import {
  setAuthCookies,
  clearAuthCookies,
} from "../utils/cookies.js";

function getUserData(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    role: user.role,
    outlet: user.outlet,
  };
}

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const { user, tokens } = await loginUser(email, password);

    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return res.status(200).json({
      message: "Login successful",
      user: getUserData(user),
    });
  } catch (error) {
    return res.status(401).json({ message: error.message });
  }
}

export async function refresh(req, res) {
  try {
    const rawToken = req.cookies.refreshToken;

    if (!rawToken) {
      return res.status(401).json({
        message: "Refresh token required",
      });
    }

    const { user, tokens } = await refreshUserSession(rawToken);

    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);

    return res.status(200).json({
      message: "Token refreshed successfully",
      user: getUserData(user),
    });
  } catch (error) {
    clearAuthCookies(res);

    return res.status(401).json({
      message: error.message,
    });
  }
}

export async function logout(req, res) {
  try {
    await logoutUser(req.cookies.refreshToken);

    clearAuthCookies(res);

    return res.status(200).json({
      message: "Logout successful",
    });
  } catch {
    clearAuthCookies(res);

    return res.status(500).json({
      message: "Logout failed",
    });
  }
}

export async function getMe(req, res) {
  const user = await User.findById(req.user.sub)
    .populate("outlet", "name code address status");

  if (!user || user.status !== "active") {
    return res.status(401).json({
      message: "Account unavailable",
    });
  }

  return res.status(200).json({
    user: getUserData(user),
  });
}