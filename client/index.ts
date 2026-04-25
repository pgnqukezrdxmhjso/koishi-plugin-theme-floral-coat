import { Context } from "@koishijs/client";

import "./index.scss";

export default function (ctx: Context) {
  ctx.theme({
    id: "floral-coat-light",
    name: "Floral Coat Light",
  });

  ctx.theme({
    id: "floral-coat-dark",
    name: "Floral Coat Dark",
  });
}
