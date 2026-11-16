import type { MenuItemRequest, UiResponse } from "@devvit/web/shared";
import { Router } from 'express';

const internalRouter = Router();

internalRouter.post<string, {}, UiResponse, MenuItemRequest>(
    '/menu/test-button',
    async (_req, res): Promise<void> => {
        res.json({
            showToast: 'Menu action clicked!',
        });
    }
);

export default internalRouter;