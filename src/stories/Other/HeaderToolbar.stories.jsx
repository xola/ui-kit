import React from "react";
import { expect } from "storybook/test";
import { Breadcrumb, Button, HeaderToolbar } from "../..";

const HeaderToolbarStories = {
    title: "Other/Header Toolbars",
    component: HeaderToolbar,
    parameters: {
        design: {
            name: "Figma",
            type: "figma",
            url: "https://www.figma.com/file/tL2vrxuBIzujkDfYvVjUhs/%E2%9A%99%EF%B8%8F-01---DS-Core?node-id=7839%3A479666&viewport=5274%2C-3037%2C0.55",
        },
    },
};

export const HeaderToolbars = () => {
    return (
        <HeaderToolbar>
            <HeaderToolbar.Breadcrumb data-testid="seller-breadcrumb">
                <Breadcrumb.Item>Seller</Breadcrumb.Item>
                <Breadcrumb.Item>Lasting Adventures</Breadcrumb.Item>
            </HeaderToolbar.Breadcrumb>
            <HeaderToolbar.Search
                placeholder="Search for seller"
                className="border border-gray-lighter"
                onSubmit={() => {
                    // eslint-disable-next-line no-alert
                    alert("Search bar not implemented");
                }}
            />

            <Button size="medium" color="success">
                Impersonate
            </Button>
        </HeaderToolbar>
    );
};

HeaderToolbars.play = async ({ canvas, canvasElement }) => {
    await expect(canvas.getByText("Seller")).toBeInTheDocument();
    await expect(canvas.getByText("Lasting Adventures")).toBeInTheDocument();
    await expect(canvas.getByTestId("seller-breadcrumb")).toHaveTextContent("Seller/Lasting Adventures");
    await expect(canvas.getByRole("button", { name: "Impersonate" })).toBeInTheDocument();
    await expect(canvasElement.querySelector("input[placeholder='Search for seller']")).toBeInTheDocument();
};

export default HeaderToolbarStories;
