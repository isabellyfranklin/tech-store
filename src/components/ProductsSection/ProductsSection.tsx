import { useEffect, useState } from "react";
import ProductCard from "../ProductCard/ProductCard";
import ProductsHeader from "../ProductsHeader/ProductsHeader";
import styles from "./ProductsSection.module.scss";
import type { Product } from "../../types/product";
import Pagination from "../Pagination/Pagination";
import HelpBanner from "../HelpBanner/HelpBanner";

export default function ProductsSection() {
  const [produtos, setProdutos] = useState<Product[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function buscarProduto() {
      try {
        const resposta = await fetch(
          "https://dummyjson.com/products/category/smartphones?limit=8",
        );

        if(!resposta.ok){
          throw new Error("Erro ao buscar produtos")
        }

        const dados = await resposta.json();
        setProdutos(dados.products)   

      } catch {
        setErro("Não foi possivel carregar os produtos")
      } finally {
        setCarregando(false)
      }

    }

    buscarProduto();
  }, []);

  if (carregando) {
    return <p>Carregando produtos...</p>;
  }

  if (erro) {
    return <p>{erro}</p>;
  }
  


  return (
    <section className={styles.showcase}>
      <ProductsHeader />

      <ul className={styles.grid}>
        {produtos.map((p) => (
          <li key={p.id}>
            <ProductCard
              brand={p.brand}
              title={p.title}
              rating={p.rating}
              price={p.price}
              thumbnail={p.thumbnail}
              stock={p.stock}
              discountPercentage={p.discountPercentage}
            />
          </li>
        ))}
      </ul>

      <Pagination/>
      <HelpBanner/>
    </section>
  );
}
