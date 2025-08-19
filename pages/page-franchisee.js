import React from 'react';
import Layout from "../components/layout/Layout";
import PageTitle from "../components/sections/PageTitle";
import Franchisee from "../components/sections/Franchisee";

export default function Home() {

    return (
        <>
            <Layout HeaderStyle="one">
                <PageTitle pageName="Franchisee" />
                <Franchisee />
            </Layout>
        </>
    )
}
