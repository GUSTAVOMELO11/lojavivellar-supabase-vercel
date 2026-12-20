import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { SnGallery } from './SnGallery';

const media=[{type:'image' as const,url:'/cover.jpg'},{type:'image' as const,url:'/white.jpg'},{type:'image' as const,url:'/black.jpg'}];
const thumbs={accent:'#e32636',border:'#dddddd'};
const previousScroll=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'scrollTo');
beforeEach(()=>{
  vi.spyOn(HTMLElement.prototype,'clientWidth','get').mockReturnValue(320);
  Object.defineProperty(HTMLElement.prototype,'scrollTo',{configurable:true,value:function(this:HTMLElement, options:ScrollToOptions){this.scrollLeft=options.left??0;this.dispatchEvent(new Event('scroll'));}});
});
afterEach(()=>{cleanup();vi.restoreAllMocks();if(previousScroll)Object.defineProperty(HTMLElement.prototype,'scrollTo',previousScroll);else Reflect.deleteProperty(HTMLElement.prototype,'scrollTo');});

describe('product gallery image requests',()=>{
  it('uses thumbnails by default with no retired pagination controls',()=>{
    const {container}=render(<SnGallery media={media} title="Produto"/>);
    expect(container.querySelector('[data-gallery-model="thumbs"]')).toBeInTheDocument();
    expect(screen.getByRole('button',{name:'Ver imagem 1'})).toHaveAttribute('aria-current','true');
    expect(screen.queryByRole('button',{name:'Ir para 1'})).not.toBeInTheDocument();
    expect(screen.queryByRole('button',{name:/^Anterior$/})).not.toBeInTheDocument();
  });
  it('hides arrows and the thumbnail strip for a single image',()=>{
    const {container}=render(<SnGallery media={[media[0]!]} title="Produto"/>);
    expect(container.querySelector('[data-gallery-model="thumbs"]')).toBeInTheDocument();
    expect(container.querySelector('[data-gallery-thumbs]')).toBeNull();
    expect(screen.queryByRole('button',{name:'Próxima imagem'})).not.toBeInTheDocument();
  });
  it('starts with the first catalog image and preserves manual navigation on ordinary rerenders',()=>{
    const {rerender}=render(<SnGallery media={media} title="Produto" thumbs={thumbs}/>);
    expect(screen.getByRole('button',{name:'Ver imagem 1'})).toHaveAttribute('aria-current','true');
    fireEvent.click(screen.getByRole('button',{name:'Ver imagem 3'}));
    rerender(<SnGallery media={media} title="Produto atualizado" thumbs={thumbs}/>);
    expect(screen.getByRole('button',{name:'Ver imagem 3'})).toHaveAttribute('aria-current','true');
  });
  it('returns to the variant photo on another explicit click even when its URL is unchanged',()=>{
    const selected={url:'/white.jpg'};
    const {rerender}=render(<SnGallery media={media} title="Produto" thumbs={thumbs} imageSelection={selected}/>);
    expect(screen.getByRole('button',{name:'Ver imagem 2'})).toHaveAttribute('aria-current','true');
    fireEvent.click(screen.getByRole('button',{name:'Ver imagem 1'}));
    rerender(<SnGallery media={media} title="Produto" thumbs={thumbs} imageSelection={selected}/>);
    expect(screen.getByRole('button',{name:'Ver imagem 1'})).toHaveAttribute('aria-current','true');
    rerender(<SnGallery media={media} title="Produto" thumbs={thumbs} imageSelection={{url:'/white.jpg'}}/>);
    expect(screen.getByRole('button',{name:'Ver imagem 2'})).toHaveAttribute('aria-current','true');
  });
});

it("reuses the thumbnail until a regular gallery slide is requested", () => {
  const url = "/api/public/media/201a3ed7-fcdf-400d-ac6f-0609d1b5f989.webp";
  const {container} = render(<SnGallery media={[media[0]!, {type:"image", url}]} title="Kit" deferInactiveImages />);
  const slide = screen.getByAltText("Kit — imagem 2");
  expect(slide).not.toHaveAttribute("srcset");
  expect(slide.getAttribute("src")).toBe(container.querySelector('[aria-label="Ver imagem 2"] img')?.getAttribute("src"));
  expect(slide.getAttribute("src")).toContain("-160.webp");
  fireEvent.click(screen.getByRole("button", {name: "Ver imagem 2"}));
  expect(slide.getAttribute("srcset")).toContain("-720.webp");
});

it("preloads only the exact visible hero candidate in the server markup", () => {
  const cover = {type: "image" as const, url: "/api/public/media/201a3ed7-fcdf-400d-ac6f-0609d1b5f989.webp"};
  const markup = renderToStaticMarkup(<SnGallery media={[cover, media[1]!]} title="Kit" deferInactiveImages />);
  const page = new DOMParser().parseFromString(markup, "text/html");
  const hints = page.querySelectorAll('link[rel="preload"][as="image"]');
  const hero = page.querySelector('img[fetchpriority="high"]');
  expect(hints).toHaveLength(1);
  expect(hints[0]?.getAttribute("imagesrcset")).toBe(hero?.getAttribute("srcset"));
  expect(hints[0]?.getAttribute("imagesizes")).toBe(hero?.getAttribute("sizes"));
});
