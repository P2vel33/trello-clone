import express, { Request, Response } from "express";
import { CreateCardRequest, GetCardsResponse, ICard } from "../types/cards";
import { IdParams } from "../types/common";

export const cardsRouter = express.Router();

cardsRouter.get("/", (req: Request<{}>, res: Response<GetCardsResponse>) => {});

cardsRouter.get("/:id", (req: Request<IdParams>, res: Response<ICard>) => {});

cardsRouter.put(
  "/:id",
  (req: Request<IdParams, {}, ICard>, res: Response<ICard>) => {},
);

cardsRouter.delete("/:id", (req: Request<IdParams>, res: Response<void>) => {});

cardsRouter.post(
  "/",
  (req: Request<{}, {}, CreateCardRequest>, res: Response<ICard>) => {},
);
