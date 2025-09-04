import Button from "@/app/components/Button";
import thumb from "@/public/Images/portfolio26 (1).jpg";
import Image from "next/image";

const Mission = () => {
  return (
    <main className="mt-10">
      <div>
        <h2 className="text-2xl mb-6">This is Mission page</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Commodi et
          eveniet exercitationem, eligendi, excepturi corporis possimus illo
          deleniti nemo numquam ratione quaerat natus vero eaque temporibus sint
          vitae dolore, aliquid tenetur sunt repellendus alias aspernatur in
          nulla! Libero eligendi aliquam, soluta dolorem voluptatem earum ab
          similique esse unde iste eos velit sint reiciendis asperiores minima!
          Voluptas necessitatibus blanditiis ducimus quos qui quae doloribus
          dolor dolores? Laboriosam quam quaerat, tempora placeat aliquid
          maxime! Aspernatur porro deserunt laudantium, atque ratione quasi
          sapiente praesentium nulla unde vero possimus perferendis est! At
          velit provident architecto placeat perferendis ea quae ab quas eos
          similique, ipsum aliquid eveniet quaerat molestias debitis eligendi
          delectus commodi blanditiis odit reiciendis aperiam modi eius sequi
          ex. Deserunt, alias magni sequi veniam at dignissimos animi delectus
          iste cum. Cumque exercitationem, eaque saepe sint nesciunt non earum
          temporibus veniam nemo, odio eos culpa ullam repellat quisquam ipsa
          tenetur impedit labore nulla, harum optio incidunt doloribus
        </p>
        <Image
          placeholder="blur"
          width={300}
          height={300}
          alt="thumb"
          src={thumb}
        />
        <div className=" mt-5">
          <Button />
        </div>
      </div>
    </main>
  );
};

export default Mission;
