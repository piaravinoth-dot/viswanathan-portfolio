import {useState} from "react";
import {MdArrowBack,MdArrowOutward,MdArrowForward} from "react-icons/md";
import {portfolioProducts,productCategories,type PortfolioProduct,type ProductCategory,type ProductMedia} from "../data/products";
import "./styles/ProductsPage.css";

const filters=["All products",...productCategories] as const;
type Filter="All products"|ProductCategory;

function ProductFigure({visual,eager=false}:{visual:ProductMedia;eager?:boolean}){
  return <figure className={`pg-visual pg-visual-${visual.source}${visual.orientation==="portrait"?" pg-visual-mobile":""}`}>
    <img src={visual.cover} alt={visual.alt} width={visual.width} height={visual.height} loading={eager?"eager":"lazy"} decoding="async" fetchPriority={eager?"high":"auto"}/>
    <figcaption>{visual.label}</figcaption>
  </figure>;
}
function ProductEntry({product,index}:{product:PortfolioProduct;index:number}){
  const visual=product.media;
  return <article className={`pg-entry${!visual?" pg-entry-pending":""}${product.featured?" pg-entry-featured":""}`} style={{"--pg-tone":product.accent} as React.CSSProperties}>
    {visual?<ProductFigure visual={visual} eager={index===0}/>:<div className="pg-visual pg-visual-placeholder"><span>{product.slug==="maata"?"Screens coming soon":"Original interface capture pending"}</span></div>}
    {product.gameplay?.length?<div className="pg-gameplay" aria-label={product.name+" gameplay captures"}>{product.gameplay.map(shot=><ProductFigure key={shot.cover} visual={shot}/>)}</div>:null}
    <div className="pg-entry-copy">
      <div className="pg-entry-meta"><span>{String(index+1).padStart(2,"0")} / {product.category}</span>{product.status&&<span className="pg-status">{product.status}</span>}</div>
      <h3>{product.name}</h3>
      <p className="pg-kind">{product.kind}</p>
      <p className="pg-description">{product.description}</p>
      {product.caseStudyUrl?<a className="pg-case-link" href={product.caseStudyUrl}>View case study <MdArrowOutward aria-hidden="true"/></a>:null}
      {product.slug==="vasool-babu-birthday"&&<span className="pg-media-note">Gameplay screens coming soon</span>}
      {visual&&(visual.source!=="screenshot"||visual.needsCapture)&&<span className="pg-media-note">Interface capture pending</span>}
    </div>
  </article>;
}
function ProductGroup({title,label,products}:{title:string;label:string;products:PortfolioProduct[]}){
  if(!products.length)return null;
  return <section className="pg-group" aria-label={title}>
    <header className="pg-group-heading"><div><p className="pg-eyebrow">{label}</p><h2>{title}</h2></div><span>{String(products.length).padStart(2,"0")} PROJECTS</span></header>
    <div className="pg-grid">{products.map(product=><ProductEntry key={product.slug} product={product} index={portfolioProducts.indexOf(product)}/>)}</div>
  </section>;
}
export default function ProductsPage(){
  const [filter,setFilter]=useState<Filter>("All products");
  const visible=portfolioProducts.filter(product=>filter==="All products"||product.category===filter);
  return <div className="product-gallery-page">
    <a className="pg-skip" href="#pg-main">Skip to main content</a>
    <header className="pg-nav"><div className="pg-nav-inner"><a className="pg-monogram" href="/" aria-label="VG — Viswanathan G, portfolio home">VG</a><nav aria-label="Main navigation"><a href="/#about">About</a><a href="/#political-space">Work</a><a href="/products" aria-current="page">Products</a><a href="/#contact">Contact</a></nav></div></header>
    <main id="pg-main" className="pg-main" tabIndex={-1}>
      <section className="pg-hero">
        <a className="pg-back" href="/#products"><MdArrowBack aria-hidden="true"/> Back to portfolio</a>
        <p className="pg-eyebrow">01 / PRODUCT DESIGN &amp; CREATIVE TECHNOLOGY</p>
        <h1>Products, made<br/><em>to interact.</em></h1>
        <div className="pg-hero-bottom"><p>Designing and building digital products at the intersection of creativity, technology and everyday life.</p><div className="pg-stats"><div><strong>{String(portfolioProducts.length).padStart(2,"0")}</strong><span>Digital products</span></div><div><strong>{String(portfolioProducts.filter(p=>p.featured).length).padStart(2,"0")}</strong><span>Case studies</span></div><div><strong>{String(portfolioProducts.filter(p=>p.category==="Games").length).padStart(2,"0")}</strong><span>Interactive games</span></div></div></div>
      </section>
      <section className="pg-collection" aria-label="Product collection">
        <div className="pg-filter-bar"><div className="pg-filters" role="group" aria-label="Filter products">{filters.map(item=><button type="button" key={item} onClick={()=>setFilter(item)} aria-pressed={filter===item}>{item}</button>)}</div><p role="status" aria-live="polite">{visible.length} of {portfolioProducts.length} products</p></div>
        <ProductGroup title="Selected case studies." label="02 / FEATURED WORK" products={visible.filter(p=>p.featured)}/>
        <ProductGroup title="Beyond the expected." label="03 / INDEPENDENT PRODUCTS & BUILDS" products={visible.filter(p=>!p.featured&&p.category!=="Games")}/>
        <ProductGroup title="Beyond the screen." label="04 / INTERACTIVE EXPERIENCES" products={visible.filter(p=>p.category==="Games")}/>
      </section>
      <footer className="pg-footer"><p className="pg-eyebrow">05 / LET’S CONNECT</p><h2>Have something<br/><em>in mind?</em></h2><a href="/#contact">Get in touch <MdArrowForward aria-hidden="true"/></a></footer>
    </main>
  </div>;
}
