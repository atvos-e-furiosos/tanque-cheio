import { Request, Response, NextFunction } from 'express';

export interface SessionData {
  current_id?: number;
  current_email?: string;
  current_name?: string;
  current_role?: 'admin' | 'customer';
}

declare global {
  namespace Express {
    interface Request {
      session: SessionData & Record<string, unknown>;
    }
  }
}

export const requireAuth = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.session || !req.session.current_id) {
    res.redirect('/auth/login');
    return;
  }
  next();
};

export const requireAdmin = (req: Request, res: Response, next: NextFunction): void => {
  if (!req.session || !req.session.current_id || req.session.current_role !== 'admin') {
    res.redirect('/auth/login');
    return;
  }
  next();
};

export const sessionToLocals = (req: Request, res: Response, next: NextFunction): void => {
  res.locals.session = req.session || {};
  res.locals.current_id = req.session.current_id;
  res.locals.current_email = req.session.current_email;
  res.locals.current_name = req.session.current_name;
  res.locals.current_role = req.session.current_role;
  res.locals.isAuthenticated = !!req.session.current_id;
  next();
};
