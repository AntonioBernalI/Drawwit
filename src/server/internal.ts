import type { MenuItemRequest, UiResponse } from "@devvit/web/shared";
import { context, reddit } from '@devvit/web/server';
import { Router } from 'express';

type Post = Awaited<ReturnType<typeof reddit.submitCustomPost>>;

const internalRouter = Router();

internalRouter.post<string, {}, UiResponse, MenuItemRequest>(
    '/menu/test-button',
    async (_req, res): Promise<void> => {
        res.json({
            showToast: 'Menu action clicked!',
        });
    }
);


internalRouter.post<string, never, UiResponse, MenuItemRequest>(
    '/menu/create-game-button',
    async (_req, res): Promise<void> => {
        const { subredditName } = context;
        if (!subredditName) {
            throw new Error('subredditName is required');
        }

        const post = await reddit.submitCustomPost({
            subredditName,
            title: 'dailey game test',
            entry: 'game',
        });

        res.json({
            navigateTo: post,
        });
    }
);

export default internalRouter;