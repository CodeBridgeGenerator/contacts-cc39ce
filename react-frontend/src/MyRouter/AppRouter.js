import React from 'react';
import { Route, Routes } from 'react-router-dom';
import { connect } from 'react-redux';
import ProtectedRoute from './ProtectedRoute';

import SingleContactsPage from "../components/app_components/ContactsPage/SingleContactsPage";
import ContactProjectLayoutPage from "../components/app_components/ContactsPage/ContactProjectLayoutPage";
import SingleContactpositionsPage from "../components/app_components/ContactpositionsPage/SingleContactpositionsPage";
import ContactpositionProjectLayoutPage from "../components/app_components/ContactpositionsPage/ContactpositionProjectLayoutPage";
import SinglePhonesPage from "../components/app_components/PhonesPage/SinglePhonesPage";
import PhoneProjectLayoutPage from "../components/app_components/PhonesPage/PhoneProjectLayoutPage";
import SingleAddressesPage from "../components/app_components/AddressesPage/SingleAddressesPage";
import AddressProjectLayoutPage from "../components/app_components/AddressesPage/AddressProjectLayoutPage";
import SingleEmailsPage from "../components/app_components/EmailsPage/SingleEmailsPage";
import EmailProjectLayoutPage from "../components/app_components/EmailsPage/EmailProjectLayoutPage";
import SingleSocialmediasPage from "../components/app_components/SocialmediasPage/SingleSocialmediasPage";
import SocialmediaProjectLayoutPage from "../components/app_components/SocialmediasPage/SocialmediaProjectLayoutPage";
//  ~cb-add-import~

const AppRouter = () => {
    return (
        <Routes>
            {/* ~cb-add-unprotected-route~ */}
            <Route element={<ProtectedRoute redirectPath={'/login'} />}>
<Route path="/contacts/:singleContactsId" exact element={<SingleContactsPage />} />
<Route path="/contacts" exact element={<ContactProjectLayoutPage />} />
<Route path="/contactpositions/:singleContactpositionsId" exact element={<SingleContactpositionsPage />} />
<Route path="/contactpositions" exact element={<ContactpositionProjectLayoutPage />} />
<Route path="/phones/:singlePhonesId" exact element={<SinglePhonesPage />} />
<Route path="/phones" exact element={<PhoneProjectLayoutPage />} />
<Route path="/addresses/:singleAddressesId" exact element={<SingleAddressesPage />} />
<Route path="/addresses" exact element={<AddressProjectLayoutPage />} />
<Route path="/emails/:singleEmailsId" exact element={<SingleEmailsPage />} />
<Route path="/emails" exact element={<EmailProjectLayoutPage />} />
<Route path="/socialmedias/:singleSocialmediasId" exact element={<SingleSocialmediasPage />} />
<Route path="/socialmedias" exact element={<SocialmediaProjectLayoutPage />} />
                {/* ~cb-add-protected-route~ */}
            </Route>
        </Routes>
    );
}

const mapState = (state) => {
    const { isLoggedIn } = state.auth;
    return { isLoggedIn };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data)
});

export default connect(mapState, mapDispatch)(AppRouter);
