import React from "react";
import { render, screen } from "@testing-library/react";

import SocialmediasPage from "../SocialmediasPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders socialmedias page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <SocialmediasPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("socialmedias-datatable")).toBeInTheDocument();
    expect(screen.getByRole("socialmedias-add-button")).toBeInTheDocument();
});
