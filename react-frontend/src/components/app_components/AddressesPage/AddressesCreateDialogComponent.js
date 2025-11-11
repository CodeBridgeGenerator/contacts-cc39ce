import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import initilization from "../../../utils/init";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
      if (Object.hasOwnProperty.call(errorObj.errors, key)) {
        const element = errorObj.errors[key];
        if (element?.message) {
          errMsg[key] = element.message;
        }
      }
    }
    return errMsg.length ? errMsg : errorObj.message ? { error : errorObj.message} : {};
};

const AddressesCreateDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState({});
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [contactId, setContactId] = useState([])

    useEffect(() => {
        let init  = {};
        if (!_.isEmpty(props?.entity)) {
            init = initilization({ ...props?.entity, ...init }, [contactId], setError);
        }
        set_entity({...init});
        setError({});
    }, [props.show]);

    const validate = () => {
        let ret = true;
        const error = {};
        
        if (!ret) setError(error);
        return ret;
    }

    const onSave = async () => {
        if(!validate()) return;
        let _data = {
            contactId: _entity?.contactId?._id,street1: _entity?.street1,street2: _entity?.street2,poscode: _entity?.poscode,city: _entity?.city,state: _entity?.state,province: _entity?.province,country: _entity?.country,
            createdBy: props.user._id,
            updatedBy: props.user._id
        };

        setLoading(true);

        try {
            
        const result = await client.service("addresses").create(_data);
        const eagerResult = await client
            .service("addresses")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[result._id]}, $populate : [
                {
                    path : "contactId",
                    service : "contacts",
                    select:["contactName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Create info", message: "Info Addresses updated successfully" });
        props.onCreateResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to create");
            props.alert({ type: "error", title: "Create", message: "Failed to create in Addresses" });
        }
        setLoading(false);
    };

    

    

    useEffect(() => {
                    // on mount contacts
                    client
                        .service("contacts")
                        .find({ query: { $limit: 10000, $sort: { createdAt: -1 }, _id : urlParams.singleContactsId } })
                        .then((res) => {
                            setContactId(res.data.map((e) => { return { name: e['contactName'], value: e._id }}));
                        })
                        .catch((error) => {
                            console.debug({ error });
                            props.alert({ title: "Contacts", type: "error", message: error.message || "Failed get contacts" });
                        });
                }, []);

    const renderFooter = () => (
        <div className="flex justify-content-end">
            <Button label="save" className="p-button-text no-focus-effect" onClick={onSave} loading={loading} />
            <Button label="close" className="p-button-text no-focus-effect p-button-secondary" onClick={props.onHide} />
        </div>
    );

    const setValByKey = (key, val) => {
        let new_entity = { ..._entity, [key]: val };
        set_entity(new_entity);
        setError({});
    };

    const contactIdOptions = contactId.map((elem) => ({ name: elem.name, value: elem.value }));

    return (
        <Dialog header="Create Addresses" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="addresses-create-dialog-component">
            <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="contactId">ContactId:</label>
                <Dropdown id="contactId" value={_entity?.contactId?._id} optionLabel="name" optionValue="value" options={contactIdOptions} onChange={(e) => setValByKey("contactId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contactId"]) ? (
              <p className="m-0" key="error-contactId">
                {error["contactId"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="street1">Street1:</label>
                <InputText id="street1" className="w-full mb-3 p-inputtext-sm" value={_entity?.street1} onChange={(e) => setValByKey("street1", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["street1"]) ? (
              <p className="m-0" key="error-street1">
                {error["street1"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="street2">Street2:</label>
                <InputText id="street2" className="w-full mb-3 p-inputtext-sm" value={_entity?.street2} onChange={(e) => setValByKey("street2", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["street2"]) ? (
              <p className="m-0" key="error-street2">
                {error["street2"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="poscode">Poscode:</label>
                <InputNumber id="poscode" className="w-full mb-3 p-inputtext-sm" value={_entity?.poscode} onChange={(e) => setValByKey("poscode", e.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["poscode"]) ? (
              <p className="m-0" key="error-poscode">
                {error["poscode"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="city">City:</label>
                <InputText id="city" className="w-full mb-3 p-inputtext-sm" value={_entity?.city} onChange={(e) => setValByKey("city", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["city"]) ? (
              <p className="m-0" key="error-city">
                {error["city"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="state">State:</label>
                <InputText id="state" className="w-full mb-3 p-inputtext-sm" value={_entity?.state} onChange={(e) => setValByKey("state", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["state"]) ? (
              <p className="m-0" key="error-state">
                {error["state"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="province">Province:</label>
                <InputText id="province" className="w-full mb-3 p-inputtext-sm" value={_entity?.province} onChange={(e) => setValByKey("province", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["province"]) ? (
              <p className="m-0" key="error-province">
                {error["province"]}
              </p>
            ) : null}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="country">Country:</label>
                <InputText id="country" className="w-full mb-3 p-inputtext-sm" value={_entity?.country} onChange={(e) => setValByKey("country", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["country"]) ? (
              <p className="m-0" key="error-country">
                {error["country"]}
              </p>
            ) : null}
          </small>
            </div>
            <small className="p-error">
                {Array.isArray(Object.keys(error))
                ? Object.keys(error).map((e, i) => (
                    <p className="m-0" key={i}>
                        {e}: {error[e]}
                    </p>
                    ))
                : error}
            </small>
            </div>
        </Dialog>
    );
};

const mapState = (state) => {
    const { user } = state.auth;
    return { user };
};
const mapDispatch = (dispatch) => ({
    alert: (data) => dispatch.toast.alert(data),
});

export default connect(mapState, mapDispatch)(AddressesCreateDialogComponent);
