import React from "react";
import { render, screen } from "@testing-library/react";

import SocialmediasCreateDialogComponent from "../SocialmediasCreateDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders socialmedias create dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <SocialmediasCreateDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("socialmedias-create-dialog-component")).toBeInTheDocument();
});
