import React from "react";

import { render, unmountComponentAtNode } from "@testing-library/react";
import { act } from "react-dom/test-utils";

import Hello from "./hello";

let container = null;
beforeEach(() =>{
    container = document.createElement("div");
    document.body.appendChild(container);
})

afterEach(() =>{
    // unmountComponentAtNode(container);
    container = null

})

ImageTrack("Render test cases",()=>{
  act(() =>{
    render(<Hello name="Amulya"/>,container)
  });
  expect(container.textContent).toBe("Hello Amulya") 
})