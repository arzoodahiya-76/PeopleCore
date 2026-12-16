
import { useState } from 'react';

import {
    useWorkforce,
    useUpdateSetting
} from '../hooks/useWorkforce';

export default function Settings() {

    const {
        data = [],
        isLoading,
        isError
    } = useWorkforce('settings');

    const mutation = useUpdateSetting();

    const [drafts, setDrafts] = useState<
        Record<string, string>
    >({});

    return (
        <div className="wf-page">

            <div className="wf-heading">
                <div>
                    <h1>Settings</h1>
                    <p>
                        Manage stored company preferences.
                    </p>
                </div>
            </div>

            <div className="wf-panel wf-settings">

                <h2>Company Configuration</h2>

                {isLoading && <p>Loading settings...</p>}

                {isError && <p>Unable to load settings.</p>}

                {mutation.isError && (
                    <p className="wf-error">
                        Failed to save setting.
                    </p>
                )}

                {mutation.isSuccess && (
                    <p>Setting saved successfully.</p>
                )}

                {data.map(row => {

                    const key = String(row.setting_key);

                    const value = drafts[key] ??
                        String(row.setting_value ?? '');

                    return (
                        <div
                            className="wf-setting-row"
                            key={key}
                        >

                            <label htmlFor={key}>
                                {key}
                            </label>

                            <input
                                id={key}
                                value={value}
                                maxLength={255}
                                onChange={e =>
                                    setDrafts(previous => ({
                                        ...previous,
                                        [key]: e.target.value
                                    }))
                                }
                            />

                            <button
                                className="wf-button"
                                disabled={
                                    mutation.isPending ||
                                    !value.trim()
                                }
                                onClick={() =>
                                    mutation.mutate({
                                        key,
                                        value
                                    })
                                }
                            >
                                Save
                            </button>

                        </div>
                    );
                })}

            </div>
        </div>
    );
}
