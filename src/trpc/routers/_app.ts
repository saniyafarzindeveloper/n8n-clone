import { z } from "zod";
import { baseProcedure, createTRPCRouter } from "../init";
import prisma from "@/lib/db";
export const appRouter = createTRPCRouter({
  //creating TRPC route
  getUsers: baseProcedure //baseProcedure is basiaclly an API call - can be PUT, PATCH, GET etc
    .query(() => {
      return prisma.user.findMany();
    }),
});
// export type definition of API
export type AppRouter = typeof appRouter;
