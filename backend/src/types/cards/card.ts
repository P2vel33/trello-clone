export interface ICard {
  id: string;
  text: string;
}

export type GetCardsResponse = ICard[];
export type CreateCardRequest = Pick<ICard, "text">;
