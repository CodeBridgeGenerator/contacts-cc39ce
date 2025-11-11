import React from "react";
import { render, screen } from "@testing-library/react";

import ContactpositionsPage from "../ContactpositionsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders contactpositions page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <ContactpositionsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("contactpositions-datatable")).toBeInTheDocument();
    expect(screen.getByRole("contactpositions-add-button")).toBeInTheDocument();
});
