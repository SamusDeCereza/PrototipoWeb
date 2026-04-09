"use client";

import { useEffect } from "react";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Home() {

  const closeDrawer = () => {
    const checkbox = document.getElementById("my-drawer-2") as HTMLInputElement;
    if (checkbox) checkbox.checked = false;
  };

  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const elements = document.querySelectorAll(".fade-in");

    elements.forEach((el) => {
      gsap.fromTo(
        el,
        {
          opacity: 0,
          y: 40, // opcional (da efecto más pro)
        },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",

          scrollTrigger: {
            trigger: el,
            start: "top 80%", // cuando entra en pantalla
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };

  }, []);

  return (
    <main className="m-0 p-0 w-full h-full max-w-screen! relative" id="gallery-container">

      <div className="drawer">
        <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
        <div className="drawer-content flex flex-col ">
          {/* Navbar */}
          <div className="z-1 fixed top-0 left-0 navbar bg-secondary/80 backdrop-blur-lg shadow-xl  text-base-100 font-roboto font-extrabold">
            <div className="flex-none lg:hidden">
              <label htmlFor="my-drawer-2" aria-label="open sidebar" className="btn btn-square btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  className="inline-block h-6 w-6 stroke-current"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              </label>
            </div>
            <div className="mx-2 inline-flex align-middle items-center gap-3 flex-1 px-2">
              <img src="/img/ruta.png" alt="" className="w-20 opacity-85"/>
              <p className="font-anton tracking-widest -skew-x-5 text-xl">RouteMind AI</p>
            </div>
            <div className="hidden flex-none lg:block">
              <ul className="menu menu-horizontal">
                <li><a href="#inicio" onClick={closeDrawer}>Inicio</a></li>
                <li><a href="#beneficios" onClick={closeDrawer}>Beneficios</a></li>
                <li><a href="#queEs" onClick={closeDrawer}>¿Qué es?</a></li>
                <li><a href="#contacto" onClick={closeDrawer}>Contáctanos</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="drawer-side">
          <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
          <ul className="menu bg-secondary/80 min-h-full w-full p-4 text-secondary-content backdrop-blur-xl">
            <li><a href="#inicio" onClick={closeDrawer}>Inicio</a></li>
            <li><a href="#beneficios" onClick={closeDrawer}>Beneficios</a></li>
            <li><a href="#queEs" onClick={closeDrawer}>¿Qué es?</a></li>
            <li><a href="#contacto onClick={closeDrawer}">Contáctanos</a></li>
          </ul>
        </div>
      </div>

      <section id="inicio" className="relative w-full max-w-screen h-[30vh] lg:h-[70vh] overflow-hidden">
        <img src="/img/photo1.webp" alt="" className="min-w-[1000px] w-full lg:min-h-full absolute -bottom-full left-1/2 -translate-x-1/2 lg:translate-none lg:bottom-0 lg:left-0"/>
        <div className="w-full h-full bg-linear-to-b from-transparent from-40% to-base-200 absolute top-0 left-0 fade-in"></div>
      </section>

      <section className="px-4 lg:px-15 lg:pt-0 pt-10">
        <article className="list justify-center items-center gap-5">
          <h1 className="font-anton -skew-x-5 text-5xl lg:text-7xl text-center tracking-widest hidden lg:block fade-in">RouteMind AI</h1>
          <h1 className="font-anton -skew-x-5 text-5xl lg:text-7xl text-center tracking-widest block lg:hidden fade-in">Route <br />Mind AI</h1>

          <h2 className="text-center font-semibold text-xl fade-in">Entregas más rapidas, rutas inteligentes.</h2>

          <p className="text-center text-lg fade-in">
            RouteMind AI analiza múltiples variables como tráfico, distancia, prioridades de entrega y capacidad de carga para generar rutas optimizadas automáticamente.
              <br />
            Todo esto sucede en tiempo real, permitiéndote adaptarte a cambios inesperados sin afectar tu operación.
          </p>

          <div className="w-fit flex-0 fade-in">
            <button className="btn btn-primary px-12 py-6">Demostración</button>
          </div>
        </article>
      </section>

      <section className="mt-20 px-4" id="beneficios">
        <article>
          <h2 className="fade-in font-anton -skew-x-5 text-4xl text-center tracking-widest opacity-85">Te ayudaremos a optimizar tus rutas.</h2>

          <div className="w-full flex flex-wrap justify-evenly gap-10 lg:gap-0 mt-10 lg:mt-20">
            <div className="w-11/12 lg:w-3/12 list items-center lg:items-start text-center lg:text-left gap-5 fade-in">

              <img src="/svg/timer.svg" alt="" className="size-15"/>

              <h3 className="text-3xl w-full mt-2">Ahorra tiempo.</h3>

              <p>
                Automatiza la planificación de rutas y elimina procesos manuales.
                Menos tiempo organizando, más tiempo entregando.
              </p>
            </div>

            <div className="w-11/12 lg:w-3/12 list items-center lg:items-start text-center lg:text-left gap-5 fade-in">

              <img src="/svg/package.svg" alt="" className="size-15"/>

              <h3 className="text-3xl w-full mt-2">Transporta más.</h3>

              <p>
                Optimiza la capacidad de tus unidades y reduce viajes innecesarios.
                Haz más con los mismos recursos.
              </p>
            </div>

            <div className="w-11/12 lg:w-3/12 list items-center lg:items-start text-center lg:text-left gap-5 fade-in">

              <img src="/svg/lightBulb.svg" alt="" className="size-15"/>

              <h3 className="text-3xl w-full mt-2">Gestiona con conciencia.</h3>

              <p>
                Toma decisiones basadas en datos en tiempo real.
                Reduce costos y mejora la eficiencia operativa.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="bg-base-300 mt-10 py-10  list items-center gap-10 px-4 lg:px-15" id="queEs">
        <article className="">
          <h2 className="font-anton -skew-x-5 text-4xl text-center tracking-widest opacity-85 fade-in">¿Qué es?</h2>
          <p className="text-center mt-5 text-lg fade-in">
                RouteMind AI es un agente inteligente que optimiza rutas de entrega mediante <br /> reglas de negocio, restricciones operativas y análisis lógico.
          </p>
        </article>

        <div className="relative w-full lg:w-6/12 overflow-hidden fade-in">
          <img src="/img/routeMind1.jpeg" alt="" className="rounded-2xl shadow-3xl"/>
        </div>
      </section>

      <section className="relative list gap-10 pb-10 ">

        <article className="relative grid grid-cols-12 overflow-hidden">

          <div className="col-span-12 block lg:hidden relative">
            <img src="img/container_2.png" alt="" className="h-auto w-10/12 lg:w-full lg:relative invisible right-1/2 translate-x-1/2 lg:trasnlate-none -top-20 lg:-top-40 lg:-right-40 "/>
            <img src="img/container_2.png" alt="" className="h-auto w-10/12 lg:w-full lg:relative absolute right-1/2 translate-x-1/2 lg:trasnlate-none -top-5 lg:-top-40 lg:-right-40 "/>
          </div>

          <div className="col-span-12 lg:col-span-6 px-4 lg:px-15 flex flex-wrap items-center">
            <div className="list gap-5">
                <h2 className="fade-in w-full font-anton -skew-x-5 text-4xl text-center tracking-widest opacity-85">Integración a la medida</h2>
                <p className="fade-in text-lg text-center">
                  Conecta RouteMind AI con tus sistemas actuales sin complicaciones.
                  Nuestra plataforma se adapta a tu flujo de trabajo para que puedas empezar a optimizar desde el primer día.
                </p>
            </div>
          </div>

          <div className="col-span-6 lg:block hidden">
            <img src="img/container_2.png" alt="" className="h-auto w-8/12 relative -top-10 -right-30 "/>
          </div>

        </article>

        <article className="grid grid-cols-12">

          <div className="col-span-12 lg:col-span-6 flex justify-center">
            <img src="/img/yellowContainer.png" alt="" className="scale-90"/>
          </div>
          
          <div className="col-span-12 lg:col-span-6 px-4 lg:px-15 list justify-center pt-10 lg:pt-0">
            <div className="list gap-5">
                <h2 className="w-full font-anton -skew-x-5 text-4xl text-center tracking-widest opacity-85">Lleva tu logística al siguiente nivel</h2>
                <p className="text-lg text-center">
                  Desde pequeñas flotas hasta grandes operaciones, RouteMind AI te brinda las herramientas para crecer sin perder el control.
                </p>
            </div>
          </div>

        </article>

        <article className="flex flex-wrap justify-evenly mt-5 px-4 gap-5">
          <div className="w-full lg:w-3/12 bg-base-300 text-base-content shadow-xl rounded-xl p-8 list gap-5">
            <h3 className="w-full font-anton -skew-x-5 text-2xl text-left tracking-widest opacity-85">La logística tradicional ya no es suficiente</h3>

            <p>
              Muchas empresas aún planifican rutas de forma manual o con criterios poco claros. Esto provoca retrasos, mayores costos y decisiones inconsistentes que afectan directamente la operación.  
            </p>

            <ul className="list-disc list gap-2">
              <li>
                Retrasos en entregas.
              </li>

              <li>
                Costos operativos elevados.
              </li>

              <li>
                Falta de adaptabilidad.
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-3/12 bg-base-300 text-base-content shadow-xl rounded-xl p-8 list gap-5">
            <h3 className="w-full font-anton -skew-x-5 text-2xl text-left tracking-widest opacity-85">Un agente inteligente que toma decisiones por ti</h3>

            <p>
              RouteMind AI optimiza rutas utilizando reglas de negocio, prioridades y múltiples variables en tiempo real. No solo calcula rutas: interpreta, decide y justifica cada elección.
            </p>

            <ul className="list-disc list gap-2">
              <li>
                Prioriza clientes importantes.
              </li>

              <li>
                Minimiza tiempo y distancia.
              </li>

              <li>
                Evita zonas restringidas.
              </li>
            </ul>
          </div>

          <div className="w-full lg:w-3/12 bg-base-300 text-base-content shadow-xl rounded-xl p-8 list gap-5">
            <h3 className="w-full font-anton -skew-x-5 text-2xl text-left tracking-widest opacity-85">Resultados que impactan tu negocio</h3>

            <p>
              Mejora la eficiencia operativa y reduce costos logísticos con decisiones más inteligentes. RouteMind AI transforma datos en acciones que optimizan cada entrega.
            </p>

            <p>            
              <span className="text-warning font-extrabold">↓</span> hasta 25% en costos
            </p>

            <p>
              <span className="text-success font-extrabold">↑</span> eficiencia operativa
            </p>

            <p>
              <span className="text-success font-extrabold">↑</span> satisfacción del cliente
            </p>
          </div>
        </article>
      </section>

      <section className="bg-base-300 w-full" id="contacto">
        <article className="list items-center py-10 gap-5 px-4 lg:px-10">
          <h2 className="fade-in font-anton -skew-x-5 text-4xl text-left tracking-widest opacity-85 w-fit px-4 lg:px-15">Contáctanos</h2>
          <p className="text-lg text-center fade-in"> 
            ¿Listo para optimizar tus rutas y llevar tu logística al siguiente nivel?
    Déjanos tus datos y uno de nuestros especialistas se pondrá en contacto contigo para mostrarte cómo RouteMind AI puede adaptarse a tu operación.
          </p>

          <form action="" className="lg:grid list g:grid-cols-2 gap-5">
            <label htmlFor="" className="fade-in">
              <p className="font-semibold">NOMBRE*</p>
              <input type="text" maxLength={40} required className="input rounded-sm!"/>
            </label>

            <label htmlFor="" className="fade-in">
              <p className="font-semibold ">EMAIL*</p>
              <input type="email" maxLength={40} required className="input rounded-sm!"/>
            </label>

            <label htmlFor="" className="fade-in">
              <p className="font-semibold">TELEFONO*</p>
              <input type="tel" maxLength={40} required className="input rounded-sm!"/>
            </label>

            <label htmlFor="" className="fade-in">
              <p className="font-semibold">MENSAJE*</p>
              <textarea name="" id="" required maxLength={255} className="textarea rounded-sm!"></textarea>
            </label>

            <div className="col-span-2 row-span-2 flex justify-center fade-in">
                <input type="submit" className="bg-primary rounded-xl text-primary-content shadow-lg px-12 py-3! font-semibold" value={"Enviar"}/>
            </div>
          </form>
        </article>
      </section>

      <footer className="w-full flex flex-wrap justify-evenly bg-secondary/80 backdrop-blur-2xl text-secondary-content items-center py-4">
        <small>©RouteMind AI Derechos reservados</small>

        <div className="list items-center gap-2">
          <p className="font-semibold">Enlaces</p>
          <ul className="grid grid-cols-2 text-sm *:hover:opacity-80 gap-2">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#beneficios">Beneficios</a></li>
            <li><a href="#queEs">¿Qué es?</a></li>
            <li><a href="#contacto">Contáctanos</a></li>
          </ul>
        </div>
      </footer>
    </main>
  );
}
