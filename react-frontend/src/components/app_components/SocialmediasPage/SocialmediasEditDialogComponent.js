/* eslint-disable react/prop-types */
import React, { useEffect, useState } from "react";
import { connect } from "react-redux";
import { useParams } from "react-router-dom";
import client from "../../../services/restClient";
import _ from "lodash";
import { Dialog } from "primereact/dialog";
import { Button } from "primereact/button";
import { InputText } from 'primereact/inputtext';
import { Dropdown } from 'primereact/dropdown';


const getSchemaValidationErrorsStrings = (errorObj) => {
    let errMsg = {};
    for (const key in errorObj.errors) {
        if (Object.hasOwnProperty.call(errorObj.errors, key)) {
            const element = errorObj.errors[key];
            if (element?.message) {
                errMsg.push(element.message);
            }
        }
    }
    return errMsg.length ? errMsg : errorObj.message ? errorObj.message : null;
};

const SocialmediasEditDialogComponent = (props) => {
    const [_entity, set_entity] = useState({});
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const urlParams = useParams();
    const [contactId, setContactId] = useState([])

    useEffect(() => {
        set_entity(props.entity);
    }, [props.entity, props.show]);

     useEffect(() => {
                    //on mount contacts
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

    const onSave = async () => {
        let _data = {
            contactId: _entity?.contactId?._id,
instagramId: _entity?.instagramId,
linkedInId: _entity?.linkedInId,
facebookId: _entity?.facebookId,
gitHubId: _entity?.gitHubId,
        };

        setLoading(true);
        try {
            
        await client.service("socialmedias").patch(_entity._id, _data);
        const eagerResult = await client
            .service("socialmedias")
            .find({ query: { $limit: 10000 ,  _id :  { $in :[_entity._id]}, $populate : [
                {
                    path : "contactId",
                    service : "contacts",
                    select:["contactName"]}
            ] }});
        props.onHide();
        props.alert({ type: "success", title: "Edit info", message: "Info socialmedias updated successfully" });
        props.onEditResult(eagerResult.data[0]);
        } catch (error) {
            console.debug("error", error);
            setError(getSchemaValidationErrorsStrings(error) || "Failed to update info");
            props.alert({ type: "error", title: "Edit info", message: "Failed to update info" });
        }
        setLoading(false);
    };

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
        <Dialog header="Edit Socialmedias" visible={props.show} closable={false} onHide={props.onHide} modal style={{ width: "40vw" }} className="min-w-max scalein animation-ease-in-out animation-duration-1000" footer={renderFooter()} resizable={false}>
            <div className="grid p-fluid overflow-y-auto"
            style={{ maxWidth: "55vw" }} role="socialmedias-edit-dialog-component">
                <div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="contactId">ContactId:</label>
                <Dropdown id="contactId" value={_entity?.contactId?._id} optionLabel="name" optionValue="value" options={contactIdOptions} onChange={(e) => setValByKey("contactId", {_id : e.value})}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["contactId"]) && (
              <p className="m-0" key="error-contactId">
                {error["contactId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="instagramId">InstagramId:</label>
                <InputText id="instagramId" className="w-full mb-3 p-inputtext-sm" value={_entity?.instagramId} onChange={(e) => setValByKey("instagramId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["instagramId"]) && (
              <p className="m-0" key="error-instagramId">
                {error["instagramId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="linkedInId">LinkedInId:</label>
                <InputText id="linkedInId" className="w-full mb-3 p-inputtext-sm" value={_entity?.linkedInId} onChange={(e) => setValByKey("linkedInId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["linkedInId"]) && (
              <p className="m-0" key="error-linkedInId">
                {error["linkedInId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="facebookId">FacebookId:</label>
                <InputText id="facebookId" className="w-full mb-3 p-inputtext-sm" value={_entity?.facebookId} onChange={(e) => setValByKey("facebookId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["facebookId"]) && (
              <p className="m-0" key="error-facebookId">
                {error["facebookId"]}
              </p>
            )}
          </small>
            </div>
<div className="col-12 md:col-6 field">
            <span className="align-items-center">
                <label htmlFor="gitHubId">GitHubId:</label>
                <InputText id="gitHubId" className="w-full mb-3 p-inputtext-sm" value={_entity?.gitHubId} onChange={(e) => setValByKey("gitHubId", e.target.value)}  />
            </span>
            <small className="p-error">
            {!_.isEmpty(error["gitHubId"]) && (
              <p className="m-0" key="error-gitHubId">
                {error["gitHubId"]}
              </p>
            )}
          </small>
            </div>
                <div className="col-12">&nbsp;</div>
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

export default connect(mapState, mapDispatch)(SocialmediasEditDialogComponent);
