const [, , method, endpoint, ...args] = process.argv;

const partes = endpoint.split("/");
const [resource, id] = partes;

async function ejecutar() {
  switch (method) {
    case "GET":
      if (id) {
        const res = await fetch(`https://fakestoreapi.com/${resource}/${id}`);
        const data = await res.json();
        console.log(data);
      } else {
        const res = await fetch(`https://fakestoreapi.com/${resource}`);
        const data = await res.json();
        console.log(data);
      }
      break;

    case "POST":
      const [title, price, category] = args;
      const resPost = await fetch(`https://fakestoreapi.com/${resource}`, {
        method: "POST",
        body: JSON.stringify({
          title,
          price,
          category,
        }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const dataPost = await resPost.json();
      console.log(dataPost);
      break;

    case "DELETE":
      const resDelete = await fetch(
        `https://fakestoreapi.com/${resource}/${id}`,
        {
          method: "DELETE",
        },
      );
      const dataDelete = await resDelete.json();
      console.log(dataDelete);
      break;
  }
}

ejecutar();
