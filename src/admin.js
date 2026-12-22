/*!
 * SPDX-FileCopyrightText: 2023 Christian Wolf <github@christianwolf.email>
 * SPDX-License-Identifier: AGPL-3.0-or-later
 */

import { createApp } from 'vue'
import AdminSettings from './components/AdminSettings/AdminSettings.vue'

const app = createApp(AdminSettings)
app.mixin({ methods: { t, n } })
app.mount('#config-snowflakestheme')
